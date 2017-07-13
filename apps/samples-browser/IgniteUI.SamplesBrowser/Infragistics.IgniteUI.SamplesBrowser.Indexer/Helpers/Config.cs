using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System.Threading;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer.Helpers
{
    class Config : ConfigBase
    {
        protected override string GetAppSetting(string key, bool checkNull = true)
        {
            return base.GetAppSetting(key + "-" + Thread.CurrentThread.CurrentCulture.TwoLetterISOLanguageName.ToUpperInvariant(), checkNull);
        }
    }
}
