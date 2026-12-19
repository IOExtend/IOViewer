using PclIO;
using PclIO.Formats.E57;

namespace IOViewer.Cli;

/// <summary>Adapts valid-return streams to the existing scene reader without separating points from their attributes.</summary>
internal sealed class E57StationSample : PclDocument
{
    /// <summary>
    /// Sampling decodes every scan twice (to count its valid returns and to pick them), while the capped reader stops
    /// at the limit. Above this many declared records for each point of the limit counting would dominate the export,
    /// so quotas come from declared records and each scan is sampled within a bounded window instead.
    /// </summary>
    internal const long MaxRecordsPerPoint = 4;

    // Positions do not decide whether a return is valid, so counting needs no transform.
    private static readonly PclReadOptions CountOptions = PclReadOptions.Default with { ApplyTransform = false };

    private E57StationSample(E57Document source, IReadOnlyList<PclScan> scans) : base(source.FilePath, source.FileSize)
        => Scans = scans;

    public override PclFileKind Kind => PclFileKind.E57;
    public override IReadOnlyList<PclScan> Scans { get; }

    /// <summary>
    /// Returns a document that spreads <paramref name="budget"/> points over the scans, or <paramref name="source"/>
    /// when the ordinary capped reader should be used: the points fit, a scan cannot be read, or the budget cannot
    /// give every scan a point.
    /// </summary>
    internal static PclDocument Create(E57Document source, long budget, out long? usableCount)
    {
        usableCount = null;
        bool countValid = (Int128)source.TotalPointCount <= (Int128)budget * MaxRecordsPerPoint;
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
                return source;
            }
        }
        else
        {
            // Counting every valid return would double the decoding work above the cutoff. Split the budget by
            // declared records instead, so sampling reads each scan at most once and keeps every scan represented.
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

            // Above the cutoff the declared count can be far above the points actually read. Bound the
            // sampling window per scan so the total work stays near the budget while every scan is kept.
            long window = count;
            if (!countValid)
            {
                Int128 bound = (Int128)MaxRecordsPerPoint * quota;
                if (bound < window) window = (long)bound;
            }
            scans[i] = new SampledScan(source.Scans[i], window, quota);
        }
        return new E57StationSample(source, scans);
    }

    private sealed class SampledScan(PclScan source, long count, long quota) : PclScan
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

            long index = 0, retained = 0, next = 0;
            foreach (var point in source.ReadPoints(options with { MaxPoints = null }))
            {
                if (index >= count) yield break;
                if (index++ != next) continue;
                yield return point;
                if (++retained >= limit) yield break;
                long start = (long)((Int128)retained * count / quota);
                long end = (long)((Int128)(retained + 1) * count / quota);
                long span = end - start;
                // Vary the offset inside each bucket so periodic returns (such as paired surfaces)
                // keep all phases instead of always selecting the first return of every bucket.
                next = start + (span > 0 ? retained % span : 0);
            }
        }
    }
}
