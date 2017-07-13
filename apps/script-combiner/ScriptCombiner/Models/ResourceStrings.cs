using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Resources;
using System.Reflection;
using System;

namespace Infragistics.ScriptCombiner.Models
{
    public class ResourceStrings: ResourceStringsBase
    {
        public ResourceStrings(IConfig config)
            : base(config) { }

        protected override string Main(string key)
        {
            PropertyInfo prop = typeof(Main).GetProperty(key);
            string val = prop != null ? prop.GetValue(null) as string : null;

            return val;
        }
    }
}