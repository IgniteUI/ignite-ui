using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Razor.TagHelpers;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Model containing the options for the SizeScale property
    /// </summary>
#if MOBILE
	public partial class SizeScaleModel : MobileModelBase
#else
    public partial class SizeScaleModel : ModelBase
#endif
    {
        #region Public Properties
        ///<summary>
        ///Gets or sets the MinimumValue property.
        ///</summary>
        public Double MinimumValue
        {
            get
            {
                return GetDouble("minimumValue").Value;
            }
            set
            {
                SetDouble("minimumValue", value);
            }
        }

        ///<summary>
        ///Gets or sets the MaximumValue property.
        ///</summary>
        public Double MaximumValue
        {
            get
            {
                return GetDouble("maximumValue").Value;
            }
            set
            {
                SetDouble("maximumValue", value);
            }
        }

        ///<summary>
        ///Gets or sets the IsLogarithmic property.
        ///</summary>
		public bool IsLogarithmic
        {
            get
            {
                return GetBool("isLogarithmic").Value;
            }
            set
            {
                SetBool("isLogarithmic", value);
            }
        }

        ///<summary>
        ///Gets or sets the LogarithmBase property.
        ///</summary>
        public Int32 LogarithmBase
        {
            get
            {
                return GetInt("logarithmBase").Value;
            }
            set
            {
                SetInt("logarithmBase", value);
            }
        }

        #endregion
    }
}
