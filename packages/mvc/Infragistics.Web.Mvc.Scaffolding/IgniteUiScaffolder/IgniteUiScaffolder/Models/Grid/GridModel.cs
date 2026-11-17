namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    [Serializable]
    public class GridModel
    {
        public GridModel()
        {
            this.AppendRowsOnDemand = new AppendRowsOnDemand();
            this.Hiding = new Hiding();
            this.ColumnMoving = new ColumnMoving();
            this.ColumnFixing = new ColumnFixing();
            this.CellMerging = new CellMerging();
            this.GroupBy = new GroupBy();
            this.Filtering = new Filtering();
            this.Paging = new Paging();
            this.Selection = new Selection();
            this.Sorting = new Sorting();
            this.Updating = new Updating();
            this.Resizing = new Resizing();
            this.Responsive = new Responsive();
        }

        public AppendRowsOnDemand AppendRowsOnDemand { get; set; }

        public CellMerging CellMerging { get; set; }

        public ColumnFixing ColumnFixing { get; set; }

        public ColumnMoving ColumnMoving { get; set; }

        public Filtering Filtering { get; set; }

        public GroupBy GroupBy { get; set; }

        public Hiding Hiding { get; set; }

        public Paging Paging { get; set; }

        public Resizing Resizing { get; set; }

        public Responsive Responsive { get; set; }

        public Selection Selection { get; set; }

        public Sorting Sorting { get; set; }

        public Updating Updating { get; set; }
    }
}