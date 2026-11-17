namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum SortingMode
    {
        Single, 
        Multiple
    }

    [Serializable]
    public class Sorting : GridFeature
    {
        public Sorting()
        {
            this.Mode = SortingMode.Single;
        }
        
        public SortingMode Mode { get; set; }
    }
}