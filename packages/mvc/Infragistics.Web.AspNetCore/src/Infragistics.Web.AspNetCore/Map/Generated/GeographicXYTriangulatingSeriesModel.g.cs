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
	///class describing geographic x y triangulating series object.
	///</summary>
	public abstract partial class GeographicXYTriangulatingSeriesModel
		: GeographicMapSeriesHostModel
	{
#region Public Properties
		///<summary>
		///The name of the property from which to extract the Longitude for each item in the ItemsSource.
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
		///The name of the property from which to extract the Latitude for each item in the ItemsSource.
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
