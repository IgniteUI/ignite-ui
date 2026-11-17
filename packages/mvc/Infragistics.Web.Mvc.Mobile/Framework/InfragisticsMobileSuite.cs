using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Linq.Expressions;
using System.ComponentModel;

namespace Infragistics.Web.Mvc.Mobile
{
	public partial class InfragisticsMobileSuite<TModel>
    {
        internal HtmlHelper<TModel> Helper { get; set; }

        /// <summary>
		/// The idea of the InfragisticsMobileSuite is to provide a common means of accessing all mobile wrappers.
        /// </summary>
        /// <param name="helper"></param>
		public InfragisticsMobileSuite(HtmlHelper<TModel> helper)
        {
            this.Helper = helper;
        }
    }
}