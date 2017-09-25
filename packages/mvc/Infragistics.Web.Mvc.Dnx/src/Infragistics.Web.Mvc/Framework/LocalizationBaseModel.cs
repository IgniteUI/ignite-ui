using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc.Framework
{
    public class LocalizationBaseModel : ModelWidgetBase
	{
       
        public string Language {
            get { return GetString("language"); }
            set { SetString("language", value); }
        }
        public string Regional
        {
            get { return GetString("regional"); }
            set { SetString("regional", value); }
        }
		/// <summary>
		/// Gets/sets the Locale of the control 
		/// </summary>
		public string Locale
		{
			get
			{
				string str = this.GetJSLiteral("locale");
				if (str != null && str.Length > 1)
					return str.Substring(1, str.Length - 2);
				return null;
			}
			set
			{
				if (value == null || value.Length < 4)
					value = null;
				else
				{
					if (value[value.Length - 1] == ',')
						value = value.Substring(0, value.Length - 1);
					// value = "{" + value + "}";
				}
				this.SetJSLiteral("locale", value);
			}
		}

		public LocalizationBaseModel() { }
		public LocalizationBaseModel(IHtmlHelper htmlHelper) : base(htmlHelper) { }
	}
}