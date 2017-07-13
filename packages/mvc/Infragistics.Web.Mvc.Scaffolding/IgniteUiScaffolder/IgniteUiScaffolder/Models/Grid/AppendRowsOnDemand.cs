namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum LoadTrigger
    {
        Auto,
        Button
    }

    [Serializable]
    public class AppendRowsOnDemand : GridFeature
    {
        public AppendRowsOnDemand()
        {
            this.LoadTrigger = LoadTrigger.Auto;
            this.ChunkSize = 25;
        }

        public int ChunkSize { get; set; }

        public LoadTrigger LoadTrigger { get; set; }
    }
}