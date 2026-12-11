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
    /// Model containing the options for the CustomPaletteBrushScale property
    /// </summary>
    public partial class CustomPaletteBrushScaleModel : FillScaleBaseModel
    {
        #region Public Properties

        ///<summary>
        ///Gets or sets the brush selection mode.
        ///</summary>
        public BrushSelectionMode? BrushSelectionMode
        {
            get { return GetStringEnum<BrushSelectionMode>("brushSelectionMode"); }
            set { SetCamelizedStringEnum<BrushSelectionMode>("brushSelectionMode", value); }
        }

        #endregion
    }
}
