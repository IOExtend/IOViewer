using IOViewer.Cli;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

public sealed class E57PanoramaCliTests
{
    // ManitouNoInvalidPoints from the libE57 sample set contains five registered spherical photos.
    // https://sourceforge.net/projects/e57-3d-imgfmt/files/E57%20Examples/
    [ManitouFact]
    public void Large_Spherical_E57_Samples_Every_Scan_Without_Moving_Camera_Stations()
    {
        string input = Environment.GetEnvironmentVariable(ManitouFactAttribute.Variable)!;
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-");
        try
        {
            string snapshot = Path.Combine(temp.FullName, "manitou.json");
            Assert.Equal(0, Program.Main([input, "--json", snapshot]));

            var viewer = JsonViewerImporter.Load(snapshot);
            var panoramas = viewer.Panoramas;
            Assert.Equal(5, panoramas.Count);
            int[] originalCounts = [346444, 156408, 453627, 34178, 105045];
            for (int i = 0; i < originalCounts.Length; i++)
            {
                var panorama = panoramas[i];
                var scan = Assert.Single(viewer.Scene.Elements, element => element.Id == panorama.ElementId);
                Assert.Equal(scan.Name, panorama.Name);
                var instance = Assert.Single(viewer.Scene.Instances, item => item.ElementId == scan.Id);
                var geometry = Assert.Single(viewer.Scene.Geometries, item => item.Id == instance.GeometryId);
                Assert.InRange(geometry.Vertices.Count, originalCounts[i] * 49 / 100, originalCounts[i] * 51 / 100);
            }

            var last = panoramas[^1].Position;
            Assert.Equal(15.900563758410001, last.X, 12);
            Assert.Equal(-8.650444302558832, last.Y, 12);
            Assert.Equal(-0.0494591852764609, last.Z, 12);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    private sealed class ManitouFactAttribute : FactAttribute
    {
        public const string Variable = "IOVIEWER_E57_MANITOU_FILE";

        public ManitouFactAttribute()
        {
            if (string.IsNullOrEmpty(Environment.GetEnvironmentVariable(Variable)))
                Skip = $"Set {Variable} to the path to manitouNoInvalidPoints.e57 to run this test.";
        }
    }
}
