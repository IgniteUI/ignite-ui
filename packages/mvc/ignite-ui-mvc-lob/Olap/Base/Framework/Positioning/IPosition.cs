using System.Collections.Generic;

namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    public interface IPosition<TKey, TSortKey> where TKey : class
    {
        IEnumerable<IPositionItem<TKey, TSortKey>> GetItems();
        int ItemsCount { get; }
        int IndexOf(IPositionItem<TKey, TSortKey> positionItem);
        IPositionItem<TKey, TSortKey> this[int itemIndex] { get; }
        bool IsEmpty { get; }
    }
}