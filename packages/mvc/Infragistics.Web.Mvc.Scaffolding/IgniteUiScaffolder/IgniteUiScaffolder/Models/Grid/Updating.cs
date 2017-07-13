namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum GridEditMode
    {
        Row,
        Cell,
        Dialog,
        None
    }

    [Serializable]
    public class Updating : GridFeature
    {
        public Updating()
        {
            this.EditMode = GridEditMode.Row;
        }

        public bool EnableAddRow { get; set; }

        public bool EnableDeleteRow { get; set; }

        public GridEditMode EditMode { get; set; }
    }
}