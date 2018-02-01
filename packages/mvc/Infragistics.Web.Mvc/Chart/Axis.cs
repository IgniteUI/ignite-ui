#region usings
using System;
using System.Collections.Generic;
using System.Web;
using System.Linq.Expressions;
using System.Web.Mvc;
#endregion 

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// A wrapper for configuring an axis with a fluent interface.
    /// </summary>
    /// <typeparam name="T">The type of the items in the data source.</typeparam>
    public abstract class AxisBase<T>
    {
        /// <summary>
        /// The model to use to store configuration data.
        /// </summary>
        public abstract AxisModel AxisModel { get; }
    }

    /// <summary>
    /// wrapper around the Axis class. Allows for the same methods to be defined as the property names
    /// </summary>
    [Serializable]
    public partial class Axis<T, M, A> 
        : AxisBase<T>
        where T : class
        where M : AxisModel, new()
        where A : Axis<T, M, A>
    {
        /// <summary>
        /// The model to use to store configuration data.
        /// </summary>
        public override AxisModel AxisModel
        {
            get
            {
                return Model;
            }
        }

        private M _model = new M();
        /// <summary>
        /// The model to use to store configuration data.
        /// </summary>
        public M Model { get { return _model; } }

        /// <summary>
        /// Sets the label path to use for the axis.
        /// </summary>
        /// <param name="label">The label to use.</param>
        /// <returns>self</returns>
        public A Label(string label)
        {
            Model.Label = label;
            return (A)this;
        }

        /// <summary>
        /// Sets the label path to use for the axis.
        /// </summary>
        /// <typeparam name="TProperty">The type of the property used in the expression.</typeparam>
        /// <param name="expr">The expression the specifies the path to the property to use for labels.</param>
        /// <returns>slef</returns>
        public A Label<TProperty>(Expression<Func<T, TProperty>> expr)
        {
            ModelMetadata metadata = ModelMetadata.FromLambdaExpression(expr, new ViewDataDictionary<T>());
            Model.Label = metadata.PropertyName;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.DataSourceUrl"/>.
        /// </summary>
        /// <param name="dataSourceUrl">The data source URL.</param>
        /// <returns>self</returns>
        public A DataSourceUrl(string dataSourceUrl)
        {
            this.Model.DataSourceUrl = dataSourceUrl;
             return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.DataSourceType"/>.
        /// </summary>
        /// <param name="dataSourceType">Type of the data source.</param>
        /// <returns>self</returns>
        public A DataSourceType(string dataSourceType)
        {
            this.Model.DataSourceType = dataSourceType;
           return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.ResponseDataKey"/>.
        /// </summary>
        /// <param name="responseDataKey">The response data key.</param>
        /// <returns>self</returns>
        public A ResponseDataKey(string responseDataKey)
        {
            this.Model.ResponseDataKey = responseDataKey;
           return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.ResponseDataType"/>.
        /// </summary>
        /// <param name="responseDataType">Type of the response data.</param>
        /// <returns>self</returns>
        public A ResponseDataType(string responseDataType)
        {
           this.Model.ResponseDataType = responseDataType;
           return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelVisibility"/>.
        /// </summary>
        /// <param name="visibility">The visibility.</param>
        /// <returns>self</returns>
        public A LabelVisibility(Visibility visibility)
        {
            this.Model.LabelVisibility = visibility;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelExtent"/>.
        /// </summary>
        /// <param name="labelExtent">The extent for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelExtent(double labelExtent)
        {
            this.Model.LabelExtent = labelExtent;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelTextStyle"/>.
        /// </summary>
        /// <param name="labelTextStyle">The text style for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelTextStyle(string labelTextStyle)
        {
            this.Model.LabelTextStyle = labelTextStyle;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelAngle"/>.
        /// </summary>
        /// <param name="labelAngle">The angle for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelAngle(double labelAngle)
        {
            this.Model.LabelAngle = labelAngle;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelTextColor"/>.
        /// </summary>
        /// <param name="textColor">The text color for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelTextColor(string textColor)
        {
            this.Model.LabelTextColor = textColor;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelLocation"/>.
        /// </summary>
        /// <param name="labelLocation">The location for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelLocation(AxisLabelsLocation labelLocation)
        {
            this.Model.LabelLocation = labelLocation;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelTopMargin"/>.
        /// </summary>
        /// <param name="topMargin">The top margin for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelTopMargin(double topMargin)
        {
            this.Model.TopMargin = topMargin;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelRightMargin"/>.
        /// </summary>
        /// <param name="rightMargin">The right margin for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelRightMargin(double rightMargin)
        {
            this.Model.RightMargin = rightMargin;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelBottomMargin"/>.
        /// </summary>
        /// <param name="bottomMargin">The bottom margin for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelBottomMargin(double bottomMargin)
        {
            this.Model.BottomMargin = bottomMargin;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.LabelLeftMargin"/>.
        /// </summary>
        /// <param name="leftMargin">The left margin for the axis labels.</param>
        /// <returns>self</returns>
        public A LabelLeftMargin(double leftMargin)
        {
            this.Model.LeftMargin = leftMargin;
            return (A)this;
        }

        ///<summary>
        ///Sets the LabelHorizontalAlignment property.
        ///</summary>
        public A LabelHorizontalAlignment(HorizontalAlignment horizontalAlignment)
        {
            this.Model.LabelHorizontalAlignment = horizontalAlignment;
            return (A)this;
        }

        ///<summary>
        ///Sets the LabelVerticalAlignment property.
        ///</summary>
        public A LabelVerticalAlignment(VerticalAlignment verticalAlignment)
        {
            this.Model.LabelVerticalAlignment = verticalAlignment;
            return (A)this;
        }

        /// <summary>
        /// Sets the axis model <see cref="T:AxisModel.FormatLabel"/>.
        /// </summary>
        /// <param name="formatLabel">The label format.</param>
        /// <returns>self</returns>
        public A FormatLabel(string formatLabel)
        {
            this.Model.FormatLabel = formatLabel;
            return (A)this;
        }

        /// <summary>
        /// <see cref="DataChartModel.LocalSchemaTransform"/>
        /// </summary>
        /// <param name="localSchemaTransform"></param>
        /// <returns></returns>
        public A LocalSchemaTransform(bool localSchemaTransform)
        {
            this.Model.LocalSchemaTransform = localSchemaTransform;
            return (A)this;
        }

        /// <summary>
        /// <see cref="AxisModel.CrossingValue"/>
        /// </summary>
        /// <param name="crossingValue"></param>
        /// <returns></returns>
        public A CrossingValue(object crossingValue)
        {
            this.Model.CrossingValue = crossingValue;
            return (A)this;
        }
        public A TitleAngle(double titleAngle)
        {
            this.Model.TitleAngle = titleAngle;
            return (A)this;
        }
        public A TitleHorizontalAlignment(HorizontalAlignment horizontalAlignment)
        {
            this.Model.TitleHorizontalAlignment = horizontalAlignment;
            return (A)this;
        }
        public A TitleVerticalAlignment(VerticalAlignment verticalAlignment)
        {
            this.Model.TitleVerticalAlignment = verticalAlignment;
            return (A)this;
        }
    }
}