using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///class describing crosshair layer object.
	///</summary>
	public partial class CrosshairLayerModel
		: AnnotationLayerModel
	{
#region Public Properties
		///<summary>
		///Gets or sets whether to use value interpolation when drawing a line through the best value for the cursor position.
		///</summary>
		public bool? UseInterpolation
		{
			get
			{
				return GetBool("useInterpolation");
			}
			set
			{
				SetBool("useInterpolation", value);
			}
		}

		///<summary>
		///Gets or sets whether to display the vertical line.
		///</summary>
		public Visibility? VerticalLineVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("verticalLineVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("verticalLineVisibility", value);
			}
		}

		///<summary>
		///Gets or sets whether to display the horizontal line.
		///</summary>
		public Visibility? HorizontalLineVisibility
		{
			get
			{
				return GetStringEnum<Visibility>("horizontalLineVisibility");
			}
			set
			{
				this.SetCamelizedStringEnum("horizontalLineVisibility", value);
			}
		}

		///<summary>
		///Gets or sets whether to skip unknown values when searching for series values.
		///</summary>
		public bool? SkipUnknownValues
		{
			get
			{
				return GetBool("skipUnknownValues");
			}
			set
			{
				SetBool("skipUnknownValues", value);
			}
		}

#endregion
	}
}
