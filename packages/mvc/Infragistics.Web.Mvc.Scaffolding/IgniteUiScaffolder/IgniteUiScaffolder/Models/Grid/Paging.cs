namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    [Serializable]
    public class Paging : GridFeature
    {
        public Paging()
        {
            this.PageSize = 25;
        }

        public int PageSize { get; set; }
    }
}