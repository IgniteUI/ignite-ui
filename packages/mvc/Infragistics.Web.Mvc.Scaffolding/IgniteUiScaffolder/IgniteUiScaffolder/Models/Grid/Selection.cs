namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum SelectionMode
    {
        Row,
        Cell
    }

    [Serializable]
    public class Selection : GridFeature
    {
        public Selection()
        {
            this.Mode = SelectionMode.Row;
        }

        public SelectionMode Mode { get; set; }
    }
}