using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpTopic
    {        
        public string TopicName { get; set; }
        public string Title { get; private set; }
        public string Url { get; private set; }
        public bool IsUrlGenerated { get { return !string.IsNullOrEmpty(this.Url); } }

        public void GenerateUrl(IConfig config)
        {
            Url = string.Format(config.HelpDocUrlFormat, this.TopicName);
        }

        public HelpTopic(string title, string topicName)
        {
            Title = title;
            TopicName = topicName;
        }
    }
}