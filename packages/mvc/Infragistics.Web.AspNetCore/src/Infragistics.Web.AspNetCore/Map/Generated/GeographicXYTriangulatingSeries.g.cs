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
	///wrapper around GeographicXYTriangulatingSeriesModel class
	///</summary>
	public abstract partial class GeographicXYTriangulatingSeries<T, M, A>
		: GeographicMapSeriesHost<T, M, A>
		where T : class
		where M : GeographicXYTriangulatingSeriesModel, new()
		where A : GeographicXYTriangulatingSeries<T, M, A>
	{
		///<summary>
		///The name of the property from which to extract the Longitude for each item in the ItemsSource.
		///</summary>
		public A LongitudeMemberPath(string longitudeMemberPath)
		{
			this.Model.LongitudeMemberPath = longitudeMemberPath;
			return (A)this;
		}
		///<summary>
		///The name of the property from which to extract the Latitude for each item in the ItemsSource.
		///</summary>
		public A LatitudeMemberPath(string latitudeMemberPath)
		{
			this.Model.LatitudeMemberPath = latitudeMemberPath;
			return (A)this;
		}
		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the first vertex point in the ItemsSource.
		///</summary>
		public A TriangleVertexMemberPath1(string triangleVertexMemberPath1)
		{
			this.Model.TriangleVertexMemberPath1 = triangleVertexMemberPath1;
			return (A)this;
		}
		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the second vertex point in the ItemsSource.
		///</summary>
		public A TriangleVertexMemberPath2(string triangleVertexMemberPath2)
		{
			this.Model.TriangleVertexMemberPath2 = triangleVertexMemberPath2;
			return (A)this;
		}
		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the third vertex point in the ItemsSource.
		///</summary>
		public A TriangleVertexMemberPath3(string triangleVertexMemberPath3)
		{
			this.Model.TriangleVertexMemberPath3 = triangleVertexMemberPath3;
			return (A)this;
		}
	}
}
