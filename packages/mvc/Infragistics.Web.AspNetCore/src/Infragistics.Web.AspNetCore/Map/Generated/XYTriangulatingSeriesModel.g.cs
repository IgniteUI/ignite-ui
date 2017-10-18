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
	///class describing x y triangulating series object.
	///</summary>
	public abstract partial class XYTriangulatingSeriesModel
		: SeriesModel
	{
#region Public Properties
		///<summary>
		///The name of the property from which to extract the X-coordinate for each item in the ItemsSource.
		///</summary>
		public string XMemberPath
		{
			get
			{
				return GetString("xMemberPath");
			}
			set
			{
				SetString("xMemberPath", value);
			}
		}

		///<summary>
		///The name of the property from which to extract the Y-coordinate for each item in the ItemsSource.
		///</summary>
		public string YMemberPath
		{
			get
			{
				return GetString("yMemberPath");
			}
			set
			{
				SetString("yMemberPath", value);
			}
		}

		///<summary>
		///The X-Axis for this series.
		///</summary>
		public string XAxis
		{
			get
			{
				return GetString("xAxis");
			}
			set
			{
				SetString("xAxis", value);
			}
		}

		///<summary>
		///The Y-Axis for this series.
		///</summary>
		public string YAxis
		{
			get
			{
				return GetString("yAxis");
			}
			set
			{
				SetString("yAxis", value);
			}
		}

		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the first vertex point in the ItemsSource.
		///</summary>
		public string TriangleVertexMemberPath1
		{
			get
			{
				return GetString("triangleVertexMemberPath1");
			}
			set
			{
				SetString("triangleVertexMemberPath1", value);
			}
		}

		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the second vertex point in the ItemsSource.
		///</summary>
		public string TriangleVertexMemberPath2
		{
			get
			{
				return GetString("triangleVertexMemberPath2");
			}
			set
			{
				SetString("triangleVertexMemberPath2", value);
			}
		}

		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the third vertex point in the ItemsSource.
		///</summary>
		public string TriangleVertexMemberPath3
		{
			get
			{
				return GetString("triangleVertexMemberPath3");
			}
			set
			{
				SetString("triangleVertexMemberPath3", value);
			}
		}

#endregion
	}
}
