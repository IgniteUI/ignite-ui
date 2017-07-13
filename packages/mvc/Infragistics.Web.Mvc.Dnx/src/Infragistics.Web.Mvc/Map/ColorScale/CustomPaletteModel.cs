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
    /// Model containing the options for the CustomPalette property
    /// </summary>
    public partial class CustomPaletteModel : ColorScaleBaseModel
    {
        #region Public Properties

        ///<summary>
        ///Gets or sets the interpolation mode.
        ///</summary>
        public InterpolationMode? InterpolationMode
        {
            get { return GetStringEnum<InterpolationMode>("interpolationMode"); }
            set { SetCamelizedStringEnum<InterpolationMode>("interpolationMode", value); }
        }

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
        ///Gets the brushes collection used by this scale.
        ///</summary>
        public List<string> Palette
        {
            get
            {

                return GetIEnumerable<List<string>>("palette");
            }
            set
            {
                SetIEnumerable<List<string>>("palette", value);
            }
        }

        #endregion
    }
}
