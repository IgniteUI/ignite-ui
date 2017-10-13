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
	///class describing marker series object.
	///</summary>
	public abstract partial class MarkerSeriesModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the marker type for the current series object.
		///</summary>
		///<remarks>
		///If the MarkerTemplate property is set, the setting of the MarkerType property will be ignored.
		///</remarks>
		public MarkerType? MarkerType
		{
			get
			{
				return GetStringEnum<MarkerType>("markerType");
			}
			set
			{
				this.SetCamelizedStringEnum("markerType", value);
			}
		}

		///<summary>
		///Gets or sets the brush that specifies how the current series object's marker interiors are painted.
		///</summary>
		public string MarkerBrush
		{
			get
			{
				return GetJSLiteral("markerBrush");
			}
			set
			{
				SetBrush("markerBrush", value);
			}
		}

		///<summary>
		///Gets or sets the brush that specifies how the current series object's marker outlines are painted.
		///</summary>
		public string MarkerOutline
		{
			get
			{
				return GetJSLiteral("markerOutline");
			}
			set
			{
				SetBrush("markerOutline", value);
			}
		}

#endregion
	}
}
