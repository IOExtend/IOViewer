namespace IOViewer.Exporters;

/// <summary>Reads the lists of a scene geometry. A scene may keep them in scratch: such a list reads a whole page per
/// element access, and its enumerator and indexer can run in the interpreter of a browser build. A writer that loops over
/// a geometry copies the lists to arrays once and loops over the arrays.</summary>
internal static class GeometryLists
{
    internal static void Load<T>(IReadOnlyList<T> list, T[] target)
    {
        if (list is ICollection<T> collection)
        {
            collection.CopyTo(target, 0);
            return;
        }
        int at = 0;
        foreach (var item in list) target[at++] = item;
    }

    /// <summary>The list as an array: the array itself when it is one, else a copy.</summary>
    internal static T[] Resident<T>(IReadOnlyList<T> list)
    {
        if (list is T[] array) return array;
        var copy = new T[list.Count];
        Load(list, copy);
        return copy;
    }

    /// <summary>The elements of a list in a buffer that is reused from one call to the next.</summary>
    internal static ReadOnlySpan<T> Read<T>(IReadOnlyList<T> list, scoped ref T[] buffer)
    {
        if (list is T[] array) return array;
        int count = list.Count;
        if (buffer.Length < count) buffer = new T[count];
        Load(list, buffer);
        return buffer.AsSpan(0, count);
    }
}
