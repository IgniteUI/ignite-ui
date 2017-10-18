#region usings
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Validator action and appearance options.
    /// </summary>
    public class ComboLoadOnDemandSettings : ModelBase
    {
        #region Members
        internal const int PAGE_SIZE = 16;
        #endregion

        #region Props
        /// <summary>
        /// Sets number of items in a page.
        /// </summary>
        public int? PageSize
        {
            get { return GetInt("pageSize"); }
            set { SetInt("pageSize", value); }
        }

        /// <summary>
        /// Enable load on demand.
        /// </summary>
        public bool? Enabled
        {
            get { return GetBool("enabled"); }
            set { SetBool("enabled", value); }
        }
        #endregion

        #region SetOption
        internal void SetOption(string name, int val) { this.SetInt(name, val); }
        internal void SetOption(string name, string val) { this.SetString(name, val); }
        #endregion
    }
}