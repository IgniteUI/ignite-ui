namespace IgniteUiScaffolder.Models
{
    public class IgniteUiControlModel : IGroupableModel
    {
        public IgniteUiControlModel(string value, bool isGroup = false)
        {
            this.Value = value;
            this.IsGroup = isGroup;
        }

        public string Value { get; set; }

        public bool IsGroup { get; set; }
    }
}
