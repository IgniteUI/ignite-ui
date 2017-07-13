namespace IgniteUiScaffolder.Models
{
    using System.Collections.Generic;

    public class GroupControls
    {
        public string Name { get; set; }

        public IEnumerable<ControlModel> Controls { get; set; }
    }
}