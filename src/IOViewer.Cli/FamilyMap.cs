using IOViewer.Model;
using RvtIO.Meshes;
using RvtIO.Scene;

namespace IOViewer.Cli;

// What a Revit family file's scene reports for the viewer.
internal static class FamilyMap
{
    internal static void Apply(ViewerDocument document, RvtSceneResult result)
    {
        if (result.Diagnostics.Any(diagnostic => diagnostic.Code == "family-incomplete")) document.GeometryIncomplete = true;
        if (result.FamilyTypes is not { } family) return;
        document.FamilyTypes = new ViewerFamilyTypes
        {
            SavedIndex = family.SavedIndex,
            Types = [.. family.Types.Select(type => new ViewerFamilyType
            {
                Name = type.Name,
                Parameters = [.. type.Parameters.Select(parameter => new ViewerFamilyValue(parameter.Name, parameter.Text))],
                Instances = type.Instances?.ToList(),
                RefusalCode = type.Refusal?.Code,
                RefusalDetail = type.Refusal?.Detail ?? "",
            })],
            Geometries = [.. family.Geometries],
            Materials = [.. family.Materials],
            Program = family.Program is { } program
                ? new ViewerFamilyProgram(RvtFamilyTypeProgram.Script, program.Data!, program.MaterialIds)
                : null,
        };
    }

    // Only the one HTML page of a single family carries its types: the viewer JSON and the cluster source hold the scene
    // alone, and a document merged from several files has no single family.
    internal static bool LeavesTypesOut(bool hasTypes, string outputPath, string? jsonPath, bool merged) =>
        hasTypes && (merged || !string.IsNullOrEmpty(jsonPath)
            || outputPath.EndsWith(".json", StringComparison.OrdinalIgnoreCase)
            || outputPath.EndsWith(".ivmesh", StringComparison.OrdinalIgnoreCase));
}
