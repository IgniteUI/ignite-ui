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
	///class describing axis object.
	///</summary>
	public abstract partial class AxisModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the Title property.
		///<para>This is a dependency property.</para>
		///</summary>
		public string Title
		{
			get
			{
				return GetString("title");
			}
			set
			{
				SetString("title", value);
			}
		}

		///<summary>
		///Gets or sets the Stroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. The axis stroke will be displayed or not based on the axis type and series used with it.</remarks>
		public string Stroke
		{
			get
			{
				return GetJSLiteral("stroke");
			}
			set
			{
				SetBrush("stroke", value);
			}
		}

		///<summary>
		///Gets or sets the StrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? StrokeThickness
		{
			get
			{
				return GetDouble("strokeThickness");
			}
			set
			{
				SetDouble("strokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the Strip property.
		///<para>This is a dependency property.</para>
		///</summary>
		public string Strip
		{
			get
			{
				return GetJSLiteral("strip");
			}
			set
			{
				SetBrush("strip", value);
			}
		}

		///<summary>
		///Gets or sets the MajorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		///<remarks>Null is treated as auto. Major lines will be displayed or not based on the axis type and series used with it.</remarks>
		public string MajorStroke
		{
			get
			{
				return GetJSLiteral("majorStroke");
			}
			set
			{
				SetBrush("majorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the MajorStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? MajorStrokeThickness
		{
			get
			{
				return GetDouble("majorStrokeThickness");
			}
			set
			{
				SetDouble("majorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the MinorStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public string MinorStroke
		{
			get
			{
				return GetJSLiteral("minorStroke");
			}
			set
			{
				SetBrush("minorStroke", value);
			}
		}

		///<summary>
		///Gets or sets the MinorStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? MinorStrokeThickness
		{
			get
			{
				return GetDouble("minorStrokeThickness");
			}
			set
			{
				SetDouble("minorStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the TickStroke property.
		///<para>This is a dependency property.</para>
		///</summary>
		public string TickStroke
		{
			get
			{
				return GetJSLiteral("tickStroke");
			}
			set
			{
				SetBrush("tickStroke", value);
			}
		}

		///<summary>
		///Gets or sets the TickStrokeThickness property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? TickStrokeThickness
		{
			get
			{
				return GetDouble("tickStrokeThickness");
			}
			set
			{
				SetDouble("tickStrokeThickness", value);
			}
		}

		///<summary>
		///Gets or sets the TickLength property.
		///<para>This is a dependency property.</para>
		///</summary>
		public Double? TickLength
		{
			get
			{
				return GetDouble("tickLength");
			}
			set
			{
				SetDouble("tickLength", value);
			}
		}

		///<summary>
		///Gets or sets the IsDisabled property. If true, the axis will not be rendered.
		///<para>This is a dependency property.</para>
		///</summary>
		public bool? IsDisabled
		{
			get
			{
				return GetBool("isDisabled");
			}
			set
			{
				SetBool("isDisabled", value);
			}
		}

		///<summary>
		///Gets or sets the IsInverted property.
		///<para>This is a dependency property.</para>
		///</summary>
		public bool? IsInverted
		{
			get
			{
				return GetBool("isInverted");
			}
			set
			{
				SetBool("isInverted", value);
			}
		}

		///<summary>
		///Gets or sets whether to use more advanced heuristics when determining the initial number of labels to render, before resolving collisions, etc.
		///</summary>
		public bool? UseEnhancedIntervalManagement
		{
			get
			{
				return GetBool("useEnhancedIntervalManagement");
			}
			set
			{
				SetBool("useEnhancedIntervalManagement", value);
			}
		}

		///<summary>
		///Gets or sets the mininum desired characters to be displayed for horizontal axes when using advanced label heuristics. -1 will attempt to adjust the interval to precisely fit the horizontal labels.
		///</summary>
		public Int32? EnhancedIntervalMinimumCharacters
		{
			get
			{
				return GetInt("enhancedIntervalMinimumCharacters");
			}
			set
			{
				SetInt("enhancedIntervalMinimumCharacters", value);
			}
		}

		///<summary>
		///Gets or sets the CrossingAxis property.
		///</summary>
		public string CrossingAxis
		{
			get
			{
				return GetString("crossingAxis");
			}
			set
			{
				SetString("crossingAxis", value);
			}
		}

		///<summary>
		///Gets or sets whether the series should expect that properties in its items source may be functions that need to be
		///evaluated to yield their value. This defaults to false, as there will be a subtle performance impact to using this feature.
		///This value must be set before assigning an item's source to take effect.
		///</summary>
		public bool? ExpectFunctions
		{
			get
			{
				return GetBool("expectFunctions");
			}
			set
			{
				SetBool("expectFunctions", value);
			}
		}

#endregion
	}
}
