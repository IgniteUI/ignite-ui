namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides a generation of <see cref="IMdxAxis"/>.
    /// </summary>
    public interface IMdxAxisProvider
    {
        /// <summary>
        /// Creates MDX axis for the specified index.
        /// </summary>
        /// <param name="axisIndex">Index of the axis.</param>
        /// <returns>Instance of MDX axis.</returns>
        IMdxAxis CreateAxis(int axisIndex);
    }
}