
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface ICustomErrorViewModel
    {
        string PageTitle { get; }
        string Heading { get; }
        string Message { get; }
        string ImageUrl { get; }
		bool IsLocalInstall { get; }
    }
}
