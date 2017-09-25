namespace Infragistics.Olap.Data
{
    /// <summary>
    /// Represents a set of measures that will be used in a query.
    /// </summary>
    public interface IMeasureSet : IQuerySet
    {
        /// <summary>
        /// Gets a ReadOnlyCollection with the measures that are included in the set.
        /// </summary>
        OlapElementCollection<IMeasure> Measures { get; }
    }
}
