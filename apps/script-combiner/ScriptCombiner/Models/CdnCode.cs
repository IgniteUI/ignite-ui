using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;

namespace Infragistics.ScriptCombiner.Models
{
    /// <summary>
    /// Simple model object for CdnCode
    /// </summary>
    public class CdnCode
    {
        public string Version  { get; set; }
        public ClientRuntime ClientRuntime { get; set; }
        public string Code { get; set; }
    }
}