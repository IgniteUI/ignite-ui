using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;
using System.Linq.Expressions;
using System.ComponentModel;

namespace Infragistics.Web.Mvc
{
	public partial class InfragisticsSuite<TModel>
    {
        internal HtmlHelper<TModel> Helper { get; set; }

        /// <summary>
        /// The idea of the InfragisticsSuite is to provide a common means of accessing all wrappers.
        /// </summary>
        /// <param name="helper"></param>
		public InfragisticsSuite(HtmlHelper<TModel> helper)
        {
            this.Helper = helper;
        }
    }
}