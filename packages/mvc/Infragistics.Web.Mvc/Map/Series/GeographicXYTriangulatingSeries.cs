using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Linq.Expressions;
using System.Web.Mvc;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	public abstract partial class GeographicXYTriangulatingSeries<T, M, A>
		: GeographicMapSeriesHost<T, M, A>
		where T : class
		where M : GeographicXYTriangulatingSeriesModel, new()
		where A : GeographicXYTriangulatingSeries<T, M, A>
	{

        /// <summary>
        /// Sets the series model <see cref="T:GeographicXYTriangulatingSeries.LatitudeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A LatitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LatitudeMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the series model <see cref="T:GeographicXYTriangulatingSeries.LongitudeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A LongitudeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.LongitudeMemberPath = metadata.PropertyName;
            return (A)this;
        }

		///<summary>
		///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the first vertex point in the ItemsSource.
		///</summary>
        public A TriangleVertexMemberPath1<TProperty>(Expression<Func<T, TProperty>> expr)
		{
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.TriangleVertexMemberPath1 = metadata.PropertyName;
			return (A)this;
		}

        ///<summary>
        ///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the first vertex point in the ItemsSource.
        ///</summary>
        public A TriangleVertexMemberPath2<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.TriangleVertexMemberPath2 = metadata.PropertyName;
            return (A)this;
        }

        ///<summary>
        ///The name of the property of the TrianglesSource items which, for each triangle, contains the index of the first vertex point in the ItemsSource.
        ///</summary>
        public A TriangleVertexMemberPath3<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.TriangleVertexMemberPath3 = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="GeographicXYTriangulatingSeriesModel.TriangulationDataSource"/>.
        /// </summary>
        /// <param name="triangulationDataSource">Type triangulated file source Uri.</param>
        /// <returns>self</returns>
        public A TriangulationDataSource(string triangulationDataSource)
        {
            this.Model.TriangulationDataSource = triangulationDataSource;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="GeographicXYTriangulatingSeriesModel.TrianglesSource"/>.
        /// </summary>
        /// <param name="trianglesSource">Type triangles source.</param>
        /// <returns>self</returns>
        public A TrianglesSource(string trianglesSource)
        {
            this.Model.TrianglesSource = trianglesSource;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="GeographicXYTriangulatingSeriesModel.ItemsSource"/>.
        /// </summary>
        /// <param name="itemsSource">Type items source.</param>
        /// <returns>self</returns>
        public A ItemsSource(string itemsSource)
        {
            this.Model.ItemsSource = itemsSource;
            return (A)this;
        }
	}
}
