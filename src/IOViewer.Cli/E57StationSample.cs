using PclIO;
using PclIO.Formats.E57;

namespace IOViewer.Cli;

/// <summary>Adapts valid-return streams to the existing scene reader without separating points from their attributes.</summary>
internal sealed class E57StationSample : PclDocument
{
    // The count and sample passes together visit at most this many records per output point.
    // The E57 reader is sequential and its point limit does not count invalid records, so use
    // declared record counts to bound the sampling work before opening any point stream.
    private const int MaxRecordsPerPoint = 8;
    internal const string ReadFailureReason = "a scan could not be read during sampling";

    // Positions do not decide whether a return is valid, so counting needs no transform.
    private static readonly PclReadOptions CountOptions = PclReadOptions.Default with { ApplyTransform = false };

    private E57StationSample(E57Document source, IReadOnlyList<PclScan> scans) : base(source.FilePath, source.FileSize)
        => Scans = scans;

    public override PclFileKind Kind => PclFileKind.E57;
    public override IReadOnlyList<PclScan> Scans { get; }

    /// <summary>
    /// Returns a document that spreads <paramref name="budget"/> points over the scans, or <paramref name="source"/>
    /// when the ordinary capped reader should be used: the points fit, the count pass failed, the budget cannot
    /// give every scan a point, or reading the whole cloud would exceed the sampling work limit.
    /// </summary>
    internal static PclDocument Create(E57Document source, long budget, out long? usableCount,
        out string? fallbackReason)
    {
        usableCount = null;
        fallbackReason = null;
        long declared = source.TotalPointCount;
        Int128 recordBudget = (Int128)budget * MaxRecordsPerPoint;
        if (declared > recordBudget)
        {
            fallbackReason = "the declared record count exceeds the sampling work limit";
            return source;
        }

        bool countValid = (Int128)declared * 2 <= recordBudget;
        long[] counts;
        if (countValid)
        {
            // The engine drops invalid positions before yielding points. Count these same streams, then read
            // them again to choose valid indices with O(number of scans) plan memory.
            try
            {
                counts = source.Scans.Select(scan => scan.ReadPoints(CountOptions).LongCount()).ToArray();
            }
            catch (Exception ex) when (ex is IOException or InvalidDataException or NotSupportedException)
            {
                // The capped reader can stop before the data that fails here, so it may still read a scene.
                fallbackReason = ReadFailureReason;
                return source;
            }
        }
        else
        {
            // There is room for one pass only. Spread the quotas over the declared record ranges;
            // unlike valid point indices these still span the whole scan when returns are rejected.
            counts = source.Scans.Select(scan => Math.Max(0, scan.PointCount)).ToArray();
        }

        Int128 countTotal = 0;
        foreach (long count in counts) countTotal += count;
        if (countValid)
        {
            long total = (long)countTotal;
            usableCount = total;
            if (total <= budget) return source;
        }

        int occupied = counts.Count(count => count != 0);
        if (occupied > budget)
        {
            // One point per scan cannot fit. Keep the ordinary cap (and its diagnostics) in that case.
            usableCount = null;
            fallbackReason = "the point limit cannot reserve a point for every nonempty scan";
            return source;
        }

        // Reserve one point per nonempty scan; split the remaining budget proportionally and
        // telescope the rounded cumulative quotas so the sum is exactly the scene cap.
        Int128 remainingBudget = budget - occupied, remainingCount = countTotal - occupied;
        Int128 seen = 0, assigned = 0;
        var scans = new PclScan[counts.Length];
        for (int i = 0; i < counts.Length; i++)
        {
            long count = counts[i];
            long quota = 0;
            if (count != 0)
            {
                seen += count - 1;
                Int128 share = seen * remainingBudget / remainingCount;
                quota = (long)(1 + share - assigned);
                assigned = share;
            }

            scans[i] = new SampledScan((E57Scan)source.Scans[i], count, quota, countValid);
        }
        return new E57StationSample(source, scans);
    }

    private sealed class SampledScan(E57Scan source, long count, long quota, bool countValid) : PclScan
    {
        public override string Id => source.Id;
        public override string Name => source.Name;
        public override long PointCount => quota;
        public override IReadOnlyDictionary<string, string> Properties => source.Properties;

        public override IEnumerable<PclPoint> ReadPoints(PclReadOptions? options = null)
        {
            options ??= PclReadOptions.Default;
            long limit = Math.Min(quota, options.MaxPoints ?? long.MaxValue);
            if (limit == 0) yield break;

            var raw = options with { MaxPoints = null };
            if (!countValid)
            {
                foreach (var point in ReadByRecord(raw, limit)) yield return point;
                yield break;
            }

            long index = 0, retained = 0, next = 0;
            foreach (var point in source.ReadPoints(raw))
            {
                if (index >= count) yield break;
                if (index++ != next) continue;
                yield return point;
                if (++retained >= limit) yield break;
                next = PreferredIndex(retained, BucketBoundary(retained), BucketBoundary(retained + 1));
            }
        }

        private IEnumerable<PclPoint> ReadByRecord(PclReadOptions options, long limit)
        {
            long end = BucketBoundary(1), preferred = 0, retained = 0;
            bool sampledBucket = false;
            PclPoint? earlier = null;
            foreach (var record in source.ReadRecords(options))
            {
                if (record.RecordNumber >= end)
                {
                    // If the later returns were invalid, keep the last valid one before the target instead.
                    if (earlier is { } fallback)
                    {
                        yield return fallback;
                        if (++retained == limit) yield break;
                        earlier = null;
                    }

                    // Find the bucket containing this record, skipping any entirely invalid buckets.
                    long bucket = (long)(((Int128)(record.RecordNumber + 1) * quota - 1) / count);
                    end = BucketBoundary(bucket + 1);
                    preferred = PreferredIndex(bucket, BucketBoundary(bucket), end);
                    sampledBucket = false;
                }

                if (sampledBucket) continue;
                if (record.RecordNumber < preferred)
                {
                    earlier = record.Point;
                    continue;
                }

                earlier = null;
                sampledBucket = true;
                yield return record.Point;
                if (++retained == limit) yield break;
            }
            if (earlier is { } last) yield return last;
        }

        private long BucketBoundary(long bucket) => (long)((Int128)bucket * count / quota);

        // Vary the offset so periodic returns (such as paired surfaces) keep all phases.
        private static long PreferredIndex(long bucket, long start, long end) => start + bucket % (end - start);
    }
}
