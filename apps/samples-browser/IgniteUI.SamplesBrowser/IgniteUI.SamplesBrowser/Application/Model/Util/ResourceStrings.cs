using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;

namespace IgniteUI.SamplesBrowser.Application.Model
{
    /// <summary>The strings of App_GlobalResources/Main.resx in the culture of the current request.</summary>
    public class ResourceStrings : ResourceStringsBase
    {
        public ResourceStrings(IConfig config)
            : base(config, global::Resources.Main.ResourceManager) { }
    }
}
