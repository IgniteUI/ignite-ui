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
	///class describing geographic proportional symbol series object.
	///</summary>
	public partial class GeographicProportionalSymbolSeriesModel
		: GeographicMapSeriesHostModel
	{
#region Public Properties
		///<summary>
		///The name of the property of ItemsSource items which contains the latitude coordinate of the symbol.
		///</summary>
		public string LatitudeMemberPath
		{
			get
			{
				return GetString("latitudeMemberPath");
			}
			set
			{
				SetString("latitudeMemberPath", value);
			}
		}

		///<summary>
		///The name of the property of ItemsSource items which contains the longitude coordinate of the symbol.
		///</summary>
		public string LongitudeMemberPath
		{
			get
			{
				return GetString("longitudeMemberPath");
			}
			set
			{
				SetString("longitudeMemberPath", value);
			}
		}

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

		///<summary>
		///Gets or sets the maximum number of markerItems displayed by the current series.
		///<para>If more than the specified number of markerItems are visible, the series will automatically
		///choose a representative set.</para>
		///<para>This is a dependency property.</para>
		///</summary>
		public Int32? MaximumMarkers
		{
			get
			{
				return GetInt("maximumMarkers");
			}
			set
			{
				SetInt("maximumMarkers", value);
			}
		}

		///<summary>
		///Gets or sets the radius mapping property for the current series object.
		///</summary>
		public string RadiusMemberPath
		{
			get
			{
				return GetString("radiusMemberPath");
			}
			set
			{
				SetString("radiusMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the Label mapping property for the current series object.
		///</summary>
		public string LabelMemberPath
		{
			get
			{
				return GetString("labelMemberPath");
			}
			set
			{
				SetString("labelMemberPath", value);
			}
		}

		///<summary>
		///Gets or sets the fill mapping property for the current series object.
		///</summary>
		public string FillMemberPath
		{
			get
			{
				return GetString("fillMemberPath");
			}
			set
			{
				SetString("fillMemberPath", value);
			}
		}

#endregion
	}
}
