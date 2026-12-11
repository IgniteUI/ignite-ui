using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///class describing xam barcode object.
	///</summary>
	public abstract partial class XamBarcodeModel : ModelBase
	{
#if !MOBILE
        /// <summary>
        /// Gets or sets the ID of the barcode container.
        /// </summary>
        public string ID
        {
            get;
            set;
        }
#endif

        /// <summary>
        /// Gets or sets the width of the barcode container.
        /// </summary>
        public string Width
        {
            get
            {
                return GetString("width");
            }
            set
            {
                SetString("width", value);
            }
        }

        /// <summary>
        /// Gets or sets the height of the barcode container.
        /// </summary>
        public string Height
        {
            get
            {
                return GetString("height");
            }
            set
            {
                SetString("height", value);
            }
        }

        /// <summary>
        /// Sets custom attributes of the div on which the barcode widget will be created.
        /// </summary>
        public IDictionary<string, object> HtmlAttributes { get; set; }

#if MOBILE
		/// <summary>
		/// Gets or sets the theme to use for the barcode
		/// </summary>
		public string Theme
		{
			get { return GetString("theme"); }
			set { SetString("theme", value); }
		}
#endif
	}
}
