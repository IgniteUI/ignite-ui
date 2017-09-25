namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    public interface IPositionItem<TKey, TSortKey> where TKey : class
    {
        IPosition<TKey, TSortKey> Position { get; }
        TKey Key { get; }
        TSortKey SortKey { get; }
        string Caption { get; }
#if !TINYCLR
        int Ordinal { get; }
#endif
        bool IsExpandable { get; }
    }
}