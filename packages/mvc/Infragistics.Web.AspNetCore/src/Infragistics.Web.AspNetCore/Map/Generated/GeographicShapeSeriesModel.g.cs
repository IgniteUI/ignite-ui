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
	///class describing geographic shape series object.
	///</summary>
	public partial class GeographicShapeSeriesModel
		: GeographicShapeSeriesBaseModel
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

		///<summary>
		///The desired behavior for markers in this series which are placed too close together for the current view, resulting in a collision.
		///</summary>
		public CollisionAvoidanceType? MarkerCollisionAvoidance
		{
			get
			{
				return GetStringEnum<CollisionAvoidanceType>("markerCollisionAvoidance");
			}
			set
			{
				this.SetCamelizedStringEnum("markerCollisionAvoidance", value);
			}
		}

#endregion
	}
}
