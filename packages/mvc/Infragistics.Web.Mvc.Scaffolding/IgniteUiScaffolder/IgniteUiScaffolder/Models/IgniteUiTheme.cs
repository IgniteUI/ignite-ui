namespace IgniteUiScaffolder.Models
{
    using System.Collections.Generic;

    using Newtonsoft.Json;

    public class IgniteUiTheme
    {
        [JsonProperty("id")]
        public string Id { get; set; }

        [JsonProperty("displayName")]
        public string DisplayName { get; set; }

        [JsonProperty("stylesheets")]
        public IEnumerable<string> Stylesheets { get; set; }

        [JsonProperty("bootstrapCompatible")]
        public bool BootstrapCompatible { get; set; }

        [JsonProperty("isDefault")]
        public bool IsDefault { get; set; }
    }
}
