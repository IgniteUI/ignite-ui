
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class Video
    {
        public string Source { get; private set; }
        public string Description { get; private set; }
        public string Title { get; private set; }

        public Video(string name, string videoUrl, string description = "")
        {
            Title = name;
            Source = videoUrl;
            Description = description;
        }
    }
}