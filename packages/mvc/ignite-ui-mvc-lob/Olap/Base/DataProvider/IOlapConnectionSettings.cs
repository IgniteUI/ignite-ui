namespace Infragistics.Olap
{
    public interface IOlapConnectionSettings : IConnectionSettings
    {
        /// <summary>
        /// Returns whether there are connections setting set.
        /// </summary>
        bool HasConnectionSettings { get; }
    }
}
