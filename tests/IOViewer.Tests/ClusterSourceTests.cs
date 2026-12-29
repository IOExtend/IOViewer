using System.Text.Json;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Model;
using Xunit;

namespace IOViewer.Tests;

public class ClusterSourceTests
{
    // A list that is only enumerated, and one that also copies, stand for the lists a browser scene keeps in scratch.
    private sealed class EnumeratedList<T>(IReadOnlyList<T> items) : IReadOnlyList<T>
    {
        public int Count => items.Count;
        public T this[int index] => items[index];
        public IEnumerator<T> GetEnumerator() => items.GetEnumerator();
        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() => GetEnumerator();
    }

    private sealed class CopiedList<T>(IReadOnlyList<T> items) : IReadOnlyList<T>, ICollection<T>
    {
        public int Count => items.Count;
        public bool IsReadOnly => true;
        public T this[int index] => items[index];
        public IEnumerator<T> GetEnumerator() => items.GetEnumerator();
        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator() => GetEnumerator();
        public int Copies { get; private set; }
        public T[]? LastTarget { get; private set; }
        public void CopyTo(T[] array, int arrayIndex)
        {
            Copies++;
            LastTarget = array;
            for (int i = 0; i < items.Count; i++) array[arrayIndex + i] = items[i];
        }
        public void Add(T item) => throw new NotSupportedException();
        public void Clear() => throw new NotSupportedException();
        public bool Contains(T item) => throw new NotSupportedException();
        public bool Remove(T item) => throw new NotSupportedException();
    }

    private static SceneDocument SceneWithRepeatedMeshes(Func<object, object> wrap)
    {
        IReadOnlyList<T> Wrapped<T>(IReadOnlyList<T> list) => (IReadOnlyList<T>)wrap(list);
        SceneGeometry Mesh(int id, Vector3d[] points, int[] indices, bool normals = true, bool uvs = true) => new()
        {
            Id = id, Vertices = Wrapped<Vector3d>(points), Indices = Wrapped<int>(indices),
            Normals = normals ? Wrapped<Vector3d>([.. points.Select(_ => Vector3d.UnitZ)]) : null,
            UVs = uvs ? Wrapped<Vector2d>([.. points.Select((point, i) => new Vector2d(i % 2, i / 2))]) : null,
        };
        Vector3d[] triangle = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY];
        Vector3d[] box = [Vector3d.Zero, Vector3d.UnitX, new(1, 1, 0), Vector3d.UnitY,
            new(0, 0, 1), new(1, 0, 1), new(1, 1, 1), new(0, 1, 1)];
        int[] boxIndices = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
        var scene = new SceneDocument();
        scene.Geometries.AddRange([
            Mesh(1, triangle, [0, 1, 2]), Mesh(2, triangle, [0, 1, 2]), Mesh(3, triangle, [0, 2, 1]),
            Mesh(4, box, boxIndices), Mesh(5, box, boxIndices), Mesh(6, box, boxIndices, normals: false),
            Mesh(7, [.. box.Select(point => point + new Vector3d(5, 0, 0))], boxIndices),
        ]);
        int[] geometryIds = [1, 2, 3, 4, 5, 6, 7, 4, 1, 99, 5];
        for (int i = 0; i < geometryIds.Length; i++)
        {
            if (geometryIds[i] == 99) continue;
            long id = 200 + i;
            scene.Elements.Add(new SceneElement { Id = id, ModelId = 1 });
            var transform = Transform3d.Identity with { Translation = new Vector3d(i * 3, -i, i % 3) };
            if (i % 4 == 1) transform = transform with { XAxis = new Vector3d(0.6, 0.8, 0), YAxis = new Vector3d(-0.8, 0.6, 0) };
            scene.Instances.Add(new SceneInstance { GeometryId = geometryIds[i], ElementId = id, Transform = transform });
        }
        return scene;
    }

    [Fact]
    public void WritesTheSameBytesWhateverKindOfListHoldsTheGeometry()
    {
        byte[] Export(Func<object, object> wrap)
        {
            using var stream = new MemoryStream();
            ClusterSourceWriter.Export(new ViewerDocument(SceneWithRepeatedMeshes(wrap)), stream);
            return stream.ToArray();
        }
        var arrays = Export(list => list is IReadOnlyList<int> ints ? ints.ToArray() : list is IReadOnlyList<Vector3d> vectors
            ? vectors.ToArray() : ((IReadOnlyList<Vector2d>)list).ToArray());
        Assert.Equal(arrays, Export(list => list is IReadOnlyList<int> ints ? new EnumeratedList<int>(ints)
            : list is IReadOnlyList<Vector3d> vectors ? new EnumeratedList<Vector3d>(vectors) : new EnumeratedList<Vector2d>((IReadOnlyList<Vector2d>)list)));
        Assert.Equal(arrays, Export(list => list is IReadOnlyList<int> ints ? new CopiedList<int>(ints)
            : list is IReadOnlyList<Vector3d> vectors ? new CopiedList<Vector3d>(vectors) : new CopiedList<Vector2d>((IReadOnlyList<Vector2d>)list)));
        Assert.Equal(arrays, Export(list => list));
    }

    [Fact]
    public void WritesThePropertiesSeparatelyAsTheEndOfTheSource()
    {
        var scene = SceneWithRepeatedMeshes(list => list);
        scene.Elements[0].Name = "Стена";
        var document = new ViewerDocument { Scene = scene };
        using var whole = new MemoryStream();
        using var parts = new MemoryStream();
        long triangles = ClusterSourceWriter.Export(document, whole);
        Assert.Equal(triangles, ClusterSourceWriter.Export(document, parts, new HtmlViewerOptions { IncludeProperties = false }));
        long geometry = parts.Length;
        ClusterSourceWriter.WriteProperties(document, parts);
        Assert.True(parts.Length > geometry);
        Assert.Equal(whole.ToArray(), parts.ToArray());
    }

    [Fact]
    public void WeldsRepeatedPositionsWithoutReservingRoomForEveryVertex()
    {
        // Unindexed triangles of 300 positions, each used a thousand times.
        var points = new Vector3d[300_000];
        for (int i = 0; i < points.Length; i++) points[i] = new Vector3d(i % 300, i % 300 * (i % 300), 0);
        var scene = new SceneDocument();
        scene.Geometries.Add(new SceneGeometry { Id = 1, Vertices = points, Indices = Array.Empty<int>() });
        scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1 });
        var document = new ViewerDocument(scene);
        using var stream = new MemoryStream(8 << 20);

        long before = GC.GetAllocatedBytesForCurrentThread();
        long triangles = ClusterSourceWriter.Export(document, stream);
        long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

        Assert.Equal(100_000, triangles);
        Assert.True(allocated < 8 << 20, $"{allocated} bytes allocated");
    }

    [Fact]
    public void DistinctPositionsOfTheSameSizeNeedNoAdditionalAttributeReads()
    {
        var scene = new SceneDocument();
        for (int id = 1; id <= 2; id++)
        {
            scene.Geometries.Add(new SceneGeometry
            {
                Id = id, Vertices = new CopiedList<Vector3d>([Vector3d.Zero, Vector3d.UnitX, new(0, id, 0)]),
                Indices = new CopiedList<int>([0, 1, 2]),
                Normals = new CopiedList<Vector3d>([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ]),
                UVs = new CopiedList<Vector2d>([new(0, 0), new(1, 0), new(0, 1)]),
            });
            scene.Instances.Add(new SceneInstance { GeometryId = id, ElementId = id });
        }

        using var stream = new MemoryStream();
        Assert.Equal(2, ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
        Assert.Equal("IMS3"u8.ToArray(), stream.ToArray()[..4]);
        foreach (var mesh in scene.Geometries)
        {
            // Positions for bounds and output, other attributes for output only. No texture needs UVs.
            Assert.Equal(2, Assert.IsType<CopiedList<Vector3d>>(mesh.Vertices).Copies);
            Assert.Equal(1, Assert.IsType<CopiedList<int>>(mesh.Indices).Copies);
            Assert.Equal(1, Assert.IsType<CopiedList<Vector3d>>(mesh.Normals).Copies);
            Assert.Equal(0, Assert.IsType<CopiedList<Vector2d>>(mesh.UVs).Copies);
        }
    }

    [Fact]
    public void ReusesPagedAttributeBuffersWithoutOverwritingResidentArrays()
    {
        Vector3d[] points = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY, Vector3d.UnitZ];
        int[] faces = [0, 2, 1, 0, 1, 3, 1, 2, 3, 2, 0, 3];
        Vector3d[] normals = [Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ];
        Vector2d[] uvs = [new(0, 0), new(1, 0), new(0, 1), new(1, 1)];
        var scene = new SceneDocument();
        scene.Textures.Add(new SceneTexture { Id = 3, Data = [1] });
        scene.Materials.Add(new SceneMaterial { Id = 2, TextureId = 3 });
        var first = new SceneGeometry
        {
            Id = 1, Vertices = new CopiedList<Vector3d>(points), Indices = new CopiedList<int>(faces),
            Normals = new CopiedList<Vector3d>(normals), UVs = new CopiedList<Vector2d>(uvs),
        };
        var resident = new SceneGeometry
        {
            Id = 2, Vertices = points.ToArray(), Indices = faces.ToArray(), Normals = normals.ToArray(), UVs = uvs.ToArray(),
        };
        var last = new SceneGeometry
        {
            Id = 3, Vertices = new CopiedList<Vector3d>(points[1..]), Indices = new CopiedList<int>([0, 1, 2]),
            Normals = new CopiedList<Vector3d>([Vector3d.UnitX, Vector3d.UnitX, Vector3d.UnitX]),
            UVs = new CopiedList<Vector2d>(uvs[1..]),
        };
        scene.Geometries.AddRange([first, resident, last]);
        foreach (var mesh in scene.Geometries)
            scene.Instances.Add(new SceneInstance { GeometryId = mesh.Id, ElementId = mesh.Id, MaterialId = 2,
                Transform = mesh == resident ? Transform3d.Identity with { XAxis = -Vector3d.UnitX } : Transform3d.Identity });

        using var stream = new MemoryStream();
        Assert.Equal(9, ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
        static T[] Target<T>(IReadOnlyList<T> list) =>
            Assert.IsType<T[]>(Assert.IsType<CopiedList<T>>(list).LastTarget);
        Assert.Same(Target(first.Vertices), Target(last.Vertices));
        Assert.Same(Target(first.Indices), Target(last.Indices));
        Assert.Same(Target(first.Normals!), Target(last.Normals!));
        Assert.NotSame(Target(last.Vertices), Target(last.Normals!));
        Assert.Same(Target(first.UVs!), Target(last.UVs!));
        Assert.Equal<Vector3d>(points, resident.Vertices);
        Assert.Equal<int>(faces, resident.Indices);
        Assert.Equal<Vector3d>(normals, resident.Normals!);
        Assert.Equal<Vector2d>(uvs, resident.UVs!);
    }

    [Fact]
    public void RejectsVertexIndexIntoUnusedTailOfAPreviousMesh()
    {
        var scene = new SceneDocument();
        scene.Geometries.Add(new SceneGeometry { Id = 1,
            Vertices = new CopiedList<Vector3d>([Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY, Vector3d.UnitZ]),
            Indices = new CopiedList<int>([0, 1, 2]) });
        scene.Geometries.Add(new SceneGeometry { Id = 2,
            Vertices = new CopiedList<Vector3d>([Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY]),
            Indices = new CopiedList<int>([0, 1, 3]) });
        scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1 });
        scene.Instances.Add(new SceneInstance { GeometryId = 2, ElementId = 2 });

        using var stream = new MemoryStream();
        Assert.Throws<InvalidDataException>(() => ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
    }

    [Theory]
    [InlineData(true)]
    [InlineData(false)]
    public void ClosedFlagRequiresOppositeEdgePairsAfterWeldingSeams(bool indexed)
    {
        Vector3d[] corners = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY, Vector3d.UnitZ];
        int[] tetrahedron = [0, 2, 1, 0, 1, 3, 1, 2, 3, 2, 0, 3];

        bool Closed(int[] faces)
        {
            var scene = new SceneDocument();
            scene.Geometries.Add(new SceneGeometry
            {
                Id = 1, Vertices = indexed ? corners : faces.Select(i => corners[i]).ToArray(),
                Indices = indexed ? faces : [],
            });
            scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1 });
            using var stream = new MemoryStream();
            ClusterSourceWriter.Export(new ViewerDocument(scene), stream);
            using var reader = new BinaryReader(stream);
            stream.Position = 0;
            Assert.Equal("IMS3"u8.ToArray(), reader.ReadBytes(4));
            // IMS3 header, then bounds through texture index in the first record.
            stream.Position = 36 + 52;
            return (reader.ReadInt32() & 1) != 0;
        }

        Assert.True(Closed(tetrahedron));
        Assert.True(Closed([.. tetrahedron, 0, 0, 1]));
        Assert.False(Closed([.. tetrahedron[..9], 0, 0, 1])); // Open shell.
        Assert.False(Closed([.. tetrahedron[..9], 0, 2, 3])); // Reversed face.
        Assert.False(Closed([.. tetrahedron, 0, 2, 1, 0, 1, 2])); // Extra pair on closed edges.
    }

    [Theory]
    [InlineData(true, true)]
    [InlineData(true, false)]
    [InlineData(false, true)]
    [InlineData(false, false)]
    public void RestartsMirroredVertexAndUvSlotsAtTheRecordBoundary(bool indexed, bool shared)
    {
        const int first = 8192 * 3;
        Vector3d[] points = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY];
        Vector2d[] uvs = [new(0, 0), new(1, 0), new(0, 1)];
        int[] order = [.. Enumerable.Range(0, first).Select(i => i % 3), 2, 0, 1];
        var scene = new SceneDocument();
        scene.Textures.Add(new SceneTexture { Id = 3, Data = [1, 2, 3] });
        scene.Materials.Add(new SceneMaterial { Id = 2, TextureId = 3 });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 1, Indices = indexed ? order : [],
            Vertices = indexed ? points : order.Select(i => points[i]).ToArray(),
            UVs = indexed ? uvs : order.Select(i => uvs[i]).ToArray(),
        });
        var mirror = Transform3d.Identity with { XAxis = -Vector3d.UnitX };
        // A plain first instance still supplies UVs for a textured copy of the same shape.
        scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1, Transform = mirror, MaterialId = shared ? null : 2 });
        if (shared) scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 2, Transform = mirror, MaterialId = 2 });

        using var stream = new MemoryStream();
        Assert.Equal(shared ? 16386 : 8193, ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
        using var reader = new BinaryReader(stream);
        stream.Position = 0;
        Assert.Equal(shared ? "IMS4"u8.ToArray() : "IMS3"u8.ToArray(), reader.ReadBytes(4));
        stream.Position = 28;
        long end = reader.ReadInt64();
        ReadRecord(first, indexed ? 3 : first, [0, 0, 0, 1, 1, 0]);
        ReadRecord(3, 3, [0, 1, 1, 0, 0, 0]);
        Assert.Equal(end, stream.Position + (shared ? 2 * 76 : 0));

        void ReadRecord(int count, int vertices, float[] firstUvs)
        {
            stream.Position += 24;
            Assert.Equal(vertices, reader.ReadInt32());
            Assert.Equal(count, reader.ReadInt32());
            stream.Position += 16;
            Assert.Equal(shared ? -1 : 0, reader.ReadInt32());
            Assert.Equal(shared ? 2 : 0, reader.ReadInt32());
            if (shared) stream.Position += 20;
            stream.Position += vertices * 12;
            Assert.Equal(0, reader.ReadInt32());
            Assert.Equal(1, reader.ReadInt32());
            Assert.Equal(2, reader.ReadInt32());
            stream.Position += (count - 3) * 4;
            Assert.Equal(firstUvs, Enumerable.Range(0, 6).Select(_ => reader.ReadSingle()));
            stream.Position += (vertices - 3) * 8;
        }
    }

    [Theory]
    [InlineData(2, double.PositiveInfinity)]
    [InlineData(3, 0d)]
    [InlineData(-1, 0d)]
    public void RejectsInvalidSlotsAndTextureCoordinates(int index, double u)
    {
        var scene = new SceneDocument();
        scene.Textures.Add(new SceneTexture { Id = 3, Data = [1] });
        scene.Materials.Add(new SceneMaterial { Id = 2, TextureId = 3 });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 1, Vertices = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY], Indices = [0, 1, index],
            UVs = [new(0, 0), new(1, 0), new(u, 1)],
        });
        scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1, MaterialId = 2 });
        using var stream = new MemoryStream();
        Assert.Throws<InvalidDataException>(() => ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
    }

    private static void AssertExactOrigin(SceneDocument scene)
    {
        // Only triangle meshes are written, so only they place the origin.
        var triangles = new SceneDocument();
        triangles.Geometries.AddRange(scene.Geometries.Where(geometry => geometry.Topology == SceneTopology.Triangles));
        var ids = triangles.Geometries.Select(geometry => geometry.Id).ToHashSet();
        triangles.Instances.AddRange(scene.Instances.Where(instance => ids.Contains(instance.GeometryId)));
        var expected = triangles.ComputeBounds().Center;
        using var stream = new MemoryStream();
        ClusterSourceWriter.Export(new ViewerDocument(scene), stream);
        using var reader = new BinaryReader(stream);
        stream.Position = 4;
        Assert.Equal(BitConverter.DoubleToInt64Bits(expected.X), reader.ReadInt64());
        Assert.Equal(BitConverter.DoubleToInt64Bits(expected.Y), reader.ReadInt64());
        Assert.Equal(BitConverter.DoubleToInt64Bits(expected.Z), reader.ReadInt64());
    }

    [Fact]
    public void LeavesNonTriangleGeometryOutOfTheOriginAndDoesNotReadIt()
    {
        // Lines have no triangle records and do not place the origin, so nothing reads their vertices.
        var points = new CopiedList<Vector3d>([new(4.1, 12.9, -0.002), new(-8.4, 5.3, 3.7)]);
        var unused = new CopiedList<Vector3d>([new(double.NaN, 0, 0), Vector3d.Zero]);
        var rotated = new Transform3d(new(0.6, 0.8, 0), new(-0.8, 0.6, 0), Vector3d.UnitZ, new(1e12, 1, -40));
        var scene = new SceneDocument();
        scene.Geometries.AddRange([
            new SceneGeometry { Id = 1, Vertices = points, Indices = [], Topology = SceneTopology.Lines },
            new SceneGeometry { Id = 2, Vertices = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY], Indices = [0, 1, 2] },
            new SceneGeometry { Id = 3, Vertices = [], Indices = [], Topology = SceneTopology.Lines },
            new SceneGeometry { Id = 4, Vertices = unused, Indices = [], Topology = SceneTopology.Lines },
        ]);
        scene.Instances.AddRange([
            new SceneInstance { GeometryId = 1, ElementId = 1, Transform = rotated },
            new SceneInstance { GeometryId = 2, ElementId = 2 },
            new SceneInstance { GeometryId = 1, ElementId = 3, Transform = rotated with { Translation = new(-1e11, 2, 100) } },
            new SceneInstance { GeometryId = 3, ElementId = 4, Transform = rotated with { Translation = new(1e15, 0, 0) } },
            new SceneInstance { GeometryId = 1, ElementId = 5 },
        ]);

        AssertExactOrigin(scene);
        Assert.Equal(0, points.Copies);
        Assert.Equal(0, unused.Copies);
    }

    [Theory]
    [InlineData(true, true)]
    [InlineData(true, false)]
    [InlineData(false, true)]
    public void KeepsTheSignOfZeroWhenReusingProjectedBounds(bool firstNegative, bool secondNegative)
    {
        var scene = new SceneDocument();
        scene.Geometries.Add(new SceneGeometry { Id = 1, Vertices = [new(1, 1, 1), new(1, 2, 1), new(1, 1, 2)], Indices = [0, 1, 2] });
        foreach (bool negative in new[] { firstNegative, secondNegative })
        {
            double zero = negative ? -0.0 : 0.0;
            var transform = new Transform3d(new(zero, 0, 0), new(zero, 1, 0), new(zero, 0, 1), new(-0.0, 0, 0));
            scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1, Transform = transform });
        }

        AssertExactOrigin(scene);
    }

    [Fact]
    public void IgnoresNonFiniteVerticesOfRepeatedGeometryThatIsNotWritten()
    {
        var scene = SceneWithRepeatedMeshes(list => list);
        scene.Geometries.Add(new SceneGeometry { Id = 8, Topology = SceneTopology.Lines,
            Vertices = [Vector3d.Zero, new(double.NaN, 1, 2), Vector3d.UnitX, Vector3d.UnitY], Indices = [] });
        scene.Instances.Add(new SceneInstance { GeometryId = 8, ElementId = 200 });
        scene.Instances.Add(new SceneInstance { GeometryId = 8, ElementId = 201, Transform = Transform3d.Identity });

        AssertExactOrigin(scene);
    }

    [Fact]
    public void TransformsBoundsAndRebasedVerticesInSceneOrder()
    {
        var transform = new Transform3d(new(1.25, 0.3, -0.2), new(-0.7, 1.1, 0.5),
            new(0.2, -0.1, 0.9), new(1e12, -1e11, 1e10));
        Vector3d[] points = [new(4.1, 12.9, -0.002), new(-8.4, 5.3, 3.7), new(7, -11, 0.456)];
        var scene = new SceneDocument();
        scene.Geometries.Add(new SceneGeometry { Id = 1, Vertices = points, Indices = [0, 1, 2] });
        scene.Instances.Add(new SceneInstance { GeometryId = 1, ElementId = 1, Transform = transform });

        using var stream = new MemoryStream();
        ClusterSourceWriter.Export(new ViewerDocument(scene), stream);
        using var reader = new BinaryReader(stream);
        stream.Position = 0;
        Assert.Equal("IMS3"u8.ToArray(), reader.ReadBytes(4));
        var origin = scene.ComputeBounds().Center;
        Assert.Equal(origin, new Vector3d(reader.ReadDouble(), reader.ReadDouble(), reader.ReadDouble()));
        var rebased = transform with { Translation = transform.Translation - origin };
        stream.Position = 36 + 56; // IMS3 header and first record header.
        foreach (var vertex in points)
        {
            var expected = rebased.Apply(vertex);
            Assert.Equal((float)expected.X, reader.ReadSingle());
            Assert.Equal((float)expected.Y, reader.ReadSingle());
            Assert.Equal((float)expected.Z, reader.ReadSingle());
        }
    }

    [Fact]
    public void RebasesTheMeshesOnTheCenterOfTheBoundsOfTheScene()
    {
        foreach (bool copied in new[] { false, true })
        {
            var scene = SceneWithRepeatedMeshes(list => copied
                ? list is IReadOnlyList<int> ints ? new CopiedList<int>(ints) : list is IReadOnlyList<Vector3d> vectors
                    ? new CopiedList<Vector3d>(vectors) : new CopiedList<Vector2d>((IReadOnlyList<Vector2d>)list)
                : list);
            using var stream = new MemoryStream();
            ClusterSourceWriter.Export(new ViewerDocument(scene), stream);
            var origin = scene.ComputeBounds().Center;
            using var reader = new BinaryReader(new MemoryStream(stream.ToArray()));
            reader.ReadInt32();
            Assert.Equal(origin, new Vector3d(reader.ReadDouble(), reader.ReadDouble(), reader.ReadDouble()));
        }
    }

    [Fact]
    public void KeepsTheOriginOfAnEmptyPlacementOutOfTheBounds()
    {
        var scene = SceneWithRepeatedMeshes(list => list);
        scene.Instances.Add(new SceneInstance { GeometryId = 4, ElementId = 200, Transform = null });
        using var stream = new MemoryStream();
        ClusterSourceWriter.Export(new ViewerDocument(scene), stream);
        using var reader = new BinaryReader(new MemoryStream(stream.ToArray()));
        reader.ReadInt32();
        Assert.Equal(scene.ComputeBounds().Center, new Vector3d(reader.ReadDouble(), reader.ReadDouble(), reader.ReadDouble()));
    }
    [Fact]
    public void KeepsWorldCoordinatesWhenAReusableTemplateWouldLoseDetail()
    {
        var scene = new SceneDocument();
        scene.Geometries.Add(new SceneGeometry { Id = 1,
            Vertices = [new(1_000_000, 0, 0), Vector3d.Zero, new(0.01, 1, 0)], Indices = [0, 1, 2] });
        scene.Geometries.Add(new SceneGeometry { Id = 2,
            Vertices = [new(-1_000_000, 0, 0), new(-1_000_000, 1, 0), new(-1_000_000, 0, 1)], Indices = [0, 1, 2] });
        for (int i = 1; i <= 3; i++)
        {
            scene.Elements.Add(new SceneElement { Id = i, ModelId = 1 });
            scene.Instances.Add(new SceneInstance { ElementId = i, GeometryId = i < 3 ? 1 : 2,
                Transform = Transform3d.Identity with { Translation = new Vector3d(0, i * 10, 0) } });
        }
        var directory = Directory.CreateTempSubdirectory();
        var path = Path.Combine(directory.FullName, "world-precision.ivmesh");
        try
        {
            Assert.Equal((3L, 0), ClusterSourceWriter.Save(new ViewerDocument(scene), path, new HtmlViewerOptions()));
            using var stream = new MemoryStream();
            Assert.Equal(3, ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
            Assert.True(stream.CanWrite);
            Assert.Equal(File.ReadAllBytes(path), stream.ToArray());
            Assert.Throws<ArgumentException>(() => ClusterSourceWriter.Export(new ViewerDocument(scene), stream));
            using var reader = new BinaryReader(File.OpenRead(path));
            Assert.Equal("IMS4"u8.ToArray(), reader.ReadBytes(4));
            Assert.Equal(0, reader.ReadDouble());
            reader.BaseStream.Position = 36 + 56;
            Assert.Equal(-1, reader.ReadInt64());
            reader.BaseStream.Position = 36 + 76 + 24;
            Assert.Equal(0.01f, reader.ReadSingle());
        }
        finally
        {
            File.Delete(path);
            directory.Delete();
        }
    }

    [Fact]
    public void SharesOnlyIdenticalSourceMeshesAndKeepsPlacementsIndependent()
    {
        var mesh = new SceneGeometry
        {
            Id = 1, Vertices = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY], Indices = [0, 1, 2],
            Normals = [Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ], UVs = [new(0, 0), new(1, 0), new(0, 1)],
        };
        var scene = new SceneDocument();
        SceneGeometry Copy(int id, Vector3d[]? points = null, int[]? indices = null, Vector3d[]? normals = null, Vector2d[]? uvs = null) => new()
        {
            Id = id, Vertices = points is null ? [.. mesh.Vertices] : [.. points],
            Indices = indices is null ? [.. mesh.Indices] : [.. indices],
            Normals = normals is null ? [.. mesh.Normals!] : [.. normals],
            UVs = uvs is null ? [.. mesh.UVs!] : [.. uvs],
        };
        scene.Geometries.AddRange([
            mesh, Copy(2, points: [new(-0.0, 0, 0), Vector3d.UnitX, Vector3d.UnitY]),
            Copy(3, points: [Vector3d.Zero, new(Math.BitIncrement(1d), 0, 0), Vector3d.UnitY]),
            Copy(4, indices: [0, 2, 1]), Copy(5, normals: [Vector3d.UnitX, Vector3d.UnitZ, Vector3d.UnitZ]),
            Copy(6, uvs: [new(0, 0), new(Math.BitIncrement(1d), 0), new(0, 1)]),
        ]);
        int[] geometryIds = [1, 1, 2, 3, 4, 5, 6, 1];
        for (int i = 0; i < geometryIds.Length; i++)
        {
            long id = 100 + i;
            scene.Elements.Add(new SceneElement { Id = id, ModelId = 1, Name = $"Part {i}" });
            var t = Transform3d.Identity with { Translation = new Vector3d(i * 10, 0, 0) };
            if (i == geometryIds.Length - 1) t = t with { XAxis = -Vector3d.UnitX };
            scene.Instances.Add(new SceneInstance { GeometryId = geometryIds[i], ElementId = id, Transform = t,
                Color = new RgbaColor((byte)i, 30, 80) });
        }
        var directory = Directory.CreateTempSubdirectory();
        var path = Path.Combine(directory.FullName, "shared.ivmesh");
        try
        {
            Assert.Equal(((long)geometryIds.Length, 0), ClusterSourceWriter.Save(new ViewerDocument(scene), path, new HtmlViewerOptions()));
            using var reader = new BinaryReader(File.OpenRead(path));
            Assert.Equal("IMS4"u8.ToArray(), reader.ReadBytes(4));
            reader.BaseStream.Position = 28;
            long end = reader.ReadInt64();
            long first = reader.BaseStream.Position;
            float? x = null;
            for (int i = 0; i < geometryIds.Length; i++)
            {
                long start = reader.BaseStream.Position;
                reader.BaseStream.Position += 24;
                int vertices = reader.ReadInt32(), indices = reader.ReadInt32();
                Assert.Equal(i, reader.ReadByte());
                reader.BaseStream.Position += 3;
                int normals = reader.ReadInt32();
                Assert.Equal(100 + i, reader.ReadInt64());
                reader.ReadInt32();
                int flags = reader.ReadInt32();
                long shape = reader.ReadInt64();
                float shiftX = reader.ReadSingle();
                reader.BaseStream.Position += 8;
                Assert.Equal(i < 3 ? first : -1L, shape);
                if (i < 3)
                {
                    x ??= shiftX;
                    Assert.Equal(i * 10, shiftX - x.Value);
                }
                if (shape == -1 || shape == start)
                    reader.BaseStream.Position += vertices * (12 * (1 + normals) + ((flags & 2) != 0 ? 8 : 0)) + indices * 4;
            }
            Assert.Equal(end, reader.BaseStream.Position);
        }
        finally
        {
            File.Delete(path);
            directory.Delete();
        }
    }

    [Fact]
    public void WritesRebasedMirroredGeometryAndPreservesMaterialAlpha()
    {
        const long elementId = 9_007_199_254_740_993;
        var scene = new SceneDocument();
        scene.PropertySets.Add(new ScenePropertySet
        {
            Id = 1, Name = "Dimensions",
            Properties = [new SceneProperty { Name = "Thickness", Value = SceneValue.FromText("300 mm") }],
        });
        scene.Elements.Add(new SceneElement { Id = elementId, ModelId = 1, Name = "Slab", PropertySetIds = [1] });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 1, Vertices = [Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY], Indices = [0, 1, 2],
            Normals = [Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ],
        });
        scene.Instances.Add(new SceneInstance
        {
            GeometryId = 1, ElementId = elementId, Color = new RgbaColor(40, 80, 120, 160),
            Transform = new(-Vector3d.UnitX, Vector3d.UnitY, Vector3d.UnitZ, new Vector3d(1_000_000, 0, 0)),
        });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 2, Topology = SceneTopology.Points, Vertices = [new(1_000_000_000, 0, 0)],
        });
        scene.Instances.Add(new SceneInstance { GeometryId = 2, ElementId = elementId });
        var directory = Directory.CreateTempSubdirectory();
        var path = Path.Combine(directory.FullName, "model.ivmesh");
        try
        {
            var doc = new ViewerDocument(scene);
            var options = new HtmlViewerOptions { Title = "Cluster review" };
            Assert.Equal((1L, 1), ClusterSourceWriter.Save(doc, path, options));
            Assert.Throws<IOException>(() => ClusterSourceWriter.Save(doc, path, options));
            using var reader = new BinaryReader(File.OpenRead(path));
            Assert.Equal("IMS3"u8.ToArray(), reader.ReadBytes(4));
            Assert.Equal(999_999.5, reader.ReadDouble());
            Assert.Equal(0.5, reader.ReadDouble());
            Assert.Equal(0, reader.ReadDouble());
            long geometryEnd = reader.ReadInt64();
            Assert.Equal(new float[] { -0.5f, -0.5f, 0, 0.5f, 0.5f, 0 }, Enumerable.Range(0, 6).Select(_ => reader.ReadSingle()));
            Assert.Equal(3, reader.ReadInt32());
            Assert.Equal(3, reader.ReadInt32());
            Assert.Equal(new byte[] { 40, 80, 120, 160 }, reader.ReadBytes(4));
            Assert.Equal(1, reader.ReadInt32());
            Assert.Equal(elementId, reader.ReadInt64());
            Assert.Equal(-1, reader.ReadInt32());
            Assert.Equal(0, reader.ReadInt32());
            Assert.Equal(new float[] { 0.5f, -0.5f, 0, 0.5f, 0.5f, 0, -0.5f, -0.5f, 0 }, Enumerable.Range(0, 9).Select(_ => reader.ReadSingle()));
            Assert.Equal(new float[] { 0, 0, 1, 0, 0, 1, 0, 0, 1 }, Enumerable.Range(0, 9).Select(_ => reader.ReadSingle()));
            Assert.Equal(0, reader.ReadInt32());
            Assert.Equal(1, reader.ReadInt32());
            Assert.Equal(2, reader.ReadInt32());
            Assert.Equal(geometryEnd, reader.BaseStream.Position);
            using var review = JsonDocument.Parse(reader.ReadBytes(reader.ReadInt32()));
            Assert.Equal("Cluster review", review.RootElement.GetProperty("title").GetString());
            Assert.Equal("9007199254740993", review.RootElement.GetProperty("elements")[0].GetProperty("id").GetString());
            Assert.Equal(elementId, reader.ReadInt64());
            using var element = JsonDocument.Parse(reader.ReadBytes(reader.ReadInt32()));
            Assert.Equal("9007199254740993", element.RootElement.GetProperty("id").GetString());
            Assert.Equal("Slab", element.RootElement.GetProperty("name").GetString());
            Assert.Equal("300 mm", element.RootElement.GetProperty("properties").GetProperty("Dimensions").GetProperty("Thickness").GetString());
            Assert.Equal(reader.BaseStream.Length, reader.BaseStream.Position);
        }
        finally
        {
            File.Delete(path);
            directory.Delete();
        }
    }
}
