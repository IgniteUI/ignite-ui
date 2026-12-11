namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides a generation of dimension <see cref="IMdxAxis"/>.
    /// </summary>
    public interface IMdxDimensionAxisProvider : IMdxAxisProvider
    {
        IMdxAxis ExtendAxis(IMdxAxis axisToExtend, int axisIndex);
    }
}