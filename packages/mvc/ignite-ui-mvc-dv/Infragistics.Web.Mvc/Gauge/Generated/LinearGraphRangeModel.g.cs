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
	///class describing linear graph range object.
	///</summary>
	public partial class LinearGraphRangeModel
	{
#region Public Properties
		///<summary>
		///Gets or sets the name of the range.
		///</summary>
		public string Name
		{
			get
			{
				return GetString("name");
			}
			set
			{
				SetString("name", value);
			}
		}

		///<summary>
		///Gets or sets the brush to use to fill the range.
		///</summary>
		public string Brush
		{
			get
			{
				return GetJSLiteral("brush");
			}
			set
			{
				SetBrush("brush", value);
			}
		}

		///<summary>
		///Gets or sets the outline to use when rendering the range.
		///</summary>
		public string Outline
		{
			get
			{
				return GetJSLiteral("outline");
			}
			set
			{
				SetBrush("outline", value);
			}
		}

		///<summary>
		///Gets or sets the value at which the range starts along the scale.
		///</summary>
		public Double? StartValue
		{
			get
			{
				return GetDouble("startValue");
			}
			set
			{
				SetDouble("startValue", value);
			}
		}

		///<summary>
		///Gets or sets the value at which the range ends along the scale.
		///</summary>
		public Double? EndValue
		{
			get
			{
				return GetDouble("endValue");
			}
			set
			{
				SetDouble("endValue", value);
			}
		}

		///<summary>
		///Gets or sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to start rendering the inner edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public Double? InnerStartExtent
		{
			get
			{
				return GetDouble("innerStartExtent");
			}
			set
			{
				SetDouble("innerStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to end rendering the inner edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public Double? InnerEndExtent
		{
			get
			{
				return GetDouble("innerEndExtent");
			}
			set
			{
				SetDouble("innerEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to start rendering the outer edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public Double? OuterStartExtent
		{
			get
			{
				return GetDouble("outerStartExtent");
			}
			set
			{
				SetDouble("outerStartExtent", value);
			}
		}

		///<summary>
		///Gets or sets the distance measured from the front/bottom of the bullet graph (from 0 to 1) at which to end rendering the outer edge of the range.
		///Values further from zero than 1 can be used to make this extend further than the normal width/height of the bullet graph.
		///</summary>
		public Double? OuterEndExtent
		{
			get
			{
				return GetDouble("outerEndExtent");
			}
			set
			{
				SetDouble("outerEndExtent", value);
			}
		}

		///<summary>
		///Gets or sets the stroke thickness to use when rendering this range's outline.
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

#endregion
	}
}
