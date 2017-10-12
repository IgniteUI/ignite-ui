using System;
using System.Collections.Generic;
using System.Linq;

using Microsoft.AspNetCore.Mvc;
using System.Linq.Expressions;
using System.ComponentModel;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.Web.Mvc
{
	public partial class InfragisticsSuite<TModel>
    {
        internal IHtmlHelper<TModel> Helper { get; set; }

        /// <summary>
        /// The idea of the InfragisticsSuite is to provide a common means of accessing all wrappers.
        /// </summary>
        /// <param name="helper"></param>
		public InfragisticsSuite(IHtmlHelper<TModel> helper)
        {
            this.Helper = helper;
        }
    }
}