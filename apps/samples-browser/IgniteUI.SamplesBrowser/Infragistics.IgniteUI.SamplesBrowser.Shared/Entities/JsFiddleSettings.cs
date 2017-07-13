
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class JsFiddleSettings
    {
        public JsFiddleSettings()
        {
        }
        public JsFiddleSettings(bool showJsFiddleButton)
        {
            this.ShowJsFiddleButton = showJsFiddleButton;
        }

        public bool ShowJsFiddleButton { get; set; }
        public string JsFiddleGitHubUrl { get; set; }
    }
}
