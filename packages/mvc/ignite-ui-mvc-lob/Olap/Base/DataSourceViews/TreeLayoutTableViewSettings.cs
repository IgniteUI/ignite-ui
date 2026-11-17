namespace Infragistics.Olap.Core
{
    internal class TreeLayoutTableViewSettings : TableViewSettings
    {
        public TreeLayoutTableViewSettings(double childrenAttributesIndentation, double dimensionAttributesIndentation)
        {
            this.RowHeaderLayout = RowHeaderLayout.Tree;
            this.ChildrenAttributesIndentation = childrenAttributesIndentation;
            this.DimensionAttributesIndentation = dimensionAttributesIndentation;
        }

        public double ChildrenAttributesIndentation { get; private set; }
        public double DimensionAttributesIndentation { get; private set; }
    }
}
