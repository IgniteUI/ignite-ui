using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using System.Collections;
using System.IO;
using Microsoft.Extensions.WebEncoders;
using System.Reflection;
using System.Text;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    /// <summary>
	/// 
	/// </summary>
    public class TimePickerItemsDelta : ModelBase
    {
        /// <summary>
		/// Defines spin delta for the hours.
		/// </summary>
		public int? Hours
        {
            get { return GetInt("hours"); }
            set { SetInt("hours", value); }
        }

        /// <summary>
        /// Defines spin delta for the minutes.
        /// </summary>
        public int? Minutes
        {
            get { return GetInt("minutes"); }
            set { SetInt("minutes", value); }
        }
    }
}