namespace IgniteUiScaffolder.Models
{
    public interface IGroupableModel
    {
        string Value { get; }
        
        bool IsGroup { get; }
    }
}