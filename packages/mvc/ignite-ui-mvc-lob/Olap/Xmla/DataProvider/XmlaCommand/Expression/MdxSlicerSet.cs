namespace Infragistics.Olap.Xmla
{
    public class MdxSlicerSet : MdxSet
    {
        public override bool SupportsElementType(IMdxElement mdxElement)
        {
            return mdxElement is IAxisFilterElement;
        }
    }
}