using Newtonsoft.Json;
using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer.Models
{
    public class SolrUpdateItem
    {
        [JsonProperty(PropertyName = "id")]
        public string ID { get; set; }

        [JsonProperty(PropertyName = "ig_source")]
        public string Source { get; set; }

        [JsonProperty(PropertyName = "ig_category")]
        public string Category { get; set; }

        [JsonProperty(PropertyName = "ig_product")]
        public string Product { get; set; }

        [JsonProperty(PropertyName = "ig_platform")]
        public string Platform { get; set; }

        [JsonProperty(PropertyName = "url")]
        public string Url { get; set; }

        [JsonProperty(PropertyName = "title")]
        public string Title { get; set; }

        [JsonProperty(PropertyName = "content")]
        public string Content { get; set; }

        [JsonProperty(PropertyName = "ig_control")]
        public IEnumerable<string> Controls { get; set; }

        [JsonProperty(PropertyName = "ig_control_friendly")]
        public IEnumerable<string> ControlsFriendly { get; set; }

        [JsonProperty(PropertyName = "ig_control_group")]
        public IEnumerable<string> ControlsGroup { get; set; }

        [JsonProperty(PropertyName = "keywords")]
		public IEnumerable<string> Keywords { get; set; }
    }
}
