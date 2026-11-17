namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum FilterMode
    {
        Simple,
        Advanced
    }

    [Serializable]
    public class Filtering : GridFeature
    {
        public Filtering()
        {
            this.Mode = FilterMode.Simple;
        }

        public FilterMode Mode { get; set; }
    }
}