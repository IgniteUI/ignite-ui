using System;
using System.Linq.Expressions;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Mvc.ViewFeatures.Internal;
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    public abstract partial class GeographicShapeSeriesBase<T, M, A>
		: GeographicMapSeriesHost<T, M, A>
		where T : class
		where M : GeographicShapeSeriesBaseModel, new()
		where A : GeographicShapeSeriesBase<T, M, A>
	{
        /// <summary>
        /// Sets the series model <see cref="T:GeographicShapeSeriesBase.ShapeMemberPath"/>.
        /// </summary>
        /// <typeparam name="TProperty">The return Type of the property in the expression.</typeparam>
        /// <param name="expr">An expression that represents the property to use for the mapping.</param>
        /// <returns>self</returns>
        public A ShapeMemberPath<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            EmptyModelMetadataProvider provider = new EmptyModelMetadataProvider();
            ModelStateDictionary dict = new ModelStateDictionary();
            ModelMetadata metadata = ExpressionMetadataProvider.FromLambdaExpression<T, TProperty>(expr, new ViewDataDictionary<T>(provider, dict), new EmptyModelMetadataProvider()).Metadata;
            Model.ShapeMemberPath = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="T:GeographicShapeSeriesBase.ShapeDataSource"/>.
        /// </summary>
        /// <param name="shapeDataSource">Type shapfeile source Uri.</param>
        /// <returns>self</returns>
        public A ShapeDataSource(string shapeDataSource)
        {
            this.Model.ShapeDataSource = shapeDataSource;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="T:GeographicShapeSeriesBase.DatabaseSource"/>.
        /// </summary>
        /// <param name="databaseSource">Type database source Uri.</param>
        /// <returns>self</returns>
        public A DatabaseSource(string databaseSource)
        {
            this.Model.DatabaseSource = databaseSource;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="T:GeographicShapeSeriesBase.ShapeStyleSelector"/>.
        /// </summary>
        /// <param name="shapeStyleSelector">The shapeStyleSelector function</param>
        /// <returns>self</returns>
        public A ShapeStyleSelector(string shapeStyleSelector)
        {
            this.Model.ShapeStyleSelector = shapeStyleSelector;
            return (A)this;
        }

        /// <summary>
        /// Sets the map model <see cref="T:GeographicShapeSeriesBase.ShapeStyle"/>.
        /// </summary>
        public A ShapeStyle(Action<ShapeStyle> builder)
        {
            ShapeStyle b = new ShapeStyle();
            builder(b);
            Model.ShapeStyle = b.Model;
            return (A)this;
        }
	}

#region ShapeStyle
    /// <summary>
    /// wrapper around the ShapeStyleModel class. Allows for the same methods to be defined as the property names
    /// </summary>
    public class ShapeStyle
    {
        private ShapeStyleModel _model = new ShapeStyleModel();

        /// <summary>
        /// The model to use to store configuration information.
        /// </summary>
        public ShapeStyleModel Model { get { return _model; } }


        /// <summary>
        /// Sets the ShapeStyle model <see cref="ShapeStyleModel.Stroke"/>.
        /// </summary>
        /// <param name="stroke">The stroke.</param>
        /// <returns>self</returns>
        public ShapeStyle Stroke(string stroke)
        {
            this.Model.Stroke = stroke;
            return this;
        }

        /// <summary>
        /// Sets the ShapeStyle model <see cref="ShapeStyleModel.Fill"/>.
        /// </summary>
        /// <param name="fill">The fill.</param>
        /// <returns>self</returns>
        public ShapeStyle Fill(string fill)
        {
            this.Model.Fill = fill;
            return this;
        }

        /// <summary>
        /// Sets the ShapeStyle model <see cref="ShapeStyleModel.Thickness"/>.
        /// </summary>
        /// <param name="thickness">The thickness.</param>
        /// <returns>self</returns>
        public ShapeStyle Thickness(double thickness)
        {
            this.Model.Thickness = thickness;
            return this;
        }

        /// <summary>
        /// Sets the ShapeStyle model <see cref="ShapeStyleModel.Opacity"/>.
        /// </summary>
        /// <param name="opacity">The opacity.</param>
        /// <returns>self</returns>
        public ShapeStyle Opacity(double opacity)
        {
            this.Model.Opacity = opacity;
            return this;
        }
    }

#endregion
}
