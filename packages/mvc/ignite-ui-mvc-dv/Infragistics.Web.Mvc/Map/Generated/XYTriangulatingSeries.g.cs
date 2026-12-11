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
	///wrapper around XYTriangulatingSeriesModel class
	///</summary>
	public abstract partial class XYTriangulatingSeries<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : XYTriangulatingSeriesModel, new()
		where A : XYTriangulatingSeries<T, M, A>
	{
		///<summary>
		///The name of the property from which to extract the X-coordinate for each item in the ItemsSource.
		///</summary>
		public A XMemberPath(string xMemberPath)
		{
			this.Model.XMemberPath = xMemberPath;
			return (A)this;
		}
		///<summary>
		///The name of the property from which to extract the Y-coordinate for each item in the ItemsSource.
		///</summary>
		public A YMemberPath(string yMemberPath)
		{
			this.Model.YMemberPath = yMemberPath;
			return (A)this;
		}
		///<summary>
		///The X-Axis for this series.
		///</summary>
		public A XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (A)this;
		}
		///<summary>
		///The Y-Axis for this series.
		///</summary>
		public A YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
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
