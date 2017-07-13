namespace IgniteUiScaffolder.Models.Grid
{
    using System;

    public enum MovingMode
    {
        Immediate,
        Deferred
    }

    [Serializable]
    public class ColumnMoving : GridFeature
    {
        public ColumnMoving()
        {
            this.Mode = MovingMode.Immediate;
        }

        public MovingMode Mode { get; set; }
    }
}
