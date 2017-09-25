namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    public interface IHierarchicalPositionItem<TKey, TSortKey> : IPositionItem<TKey, TSortKey> where TKey : class
    {
        TKey HierarchyKey { get; }
        TKey HierarchyLevelKey { get; }
        TKey ParentKey { get; }
        int Depth { get; }
    }
}