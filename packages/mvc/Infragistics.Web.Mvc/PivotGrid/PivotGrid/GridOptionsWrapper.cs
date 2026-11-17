using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="GridOptions"/> model.
    /// </summary>
    public class GridOptionsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public GridOptions Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public GridOptionsWrapper(GridOptions model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.DefaultColumnWidth"/>
        /// </summary>
        /// <param name="defaultWidth"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper DefaultColumnWidth(string defaultWidth)
        {
            this.Model.DefaultColumnWidth = defaultWidth;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.FixedHeaders"/>
        /// </summary>
        /// <param name="fixedHeaders"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper FixedHeaders(bool fixedHeaders)
        {
            this.Model.FixedHeaders = fixedHeaders;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.Caption"/>
        /// </summary>
        /// <param name="caption"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper Caption(string caption)
        {
            this.Model.Caption = caption;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.TabIndex"/>
        /// </summary>
        /// <param name="tabIndex"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper TabIndex(int tabIndex)
        {
            this.Model.TabIndex = tabIndex;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.AlternateRowStyles"/>
        /// </summary>
        /// <param name="alternateRowStyles"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper AlternateRowStyles(bool? alternateRowStyles)
        {
            this.Model.AlternateRowStyles = alternateRowStyles;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.EnableHoverStyles"/>
        /// </summary>
        /// <param name="enable"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper EnableHoverStyles(bool enable)
        {
            this.Model.EnableHoverStyles = enable;
            return this;
        }

        /// <summary>
        /// Sets the grid options model <see cref="GridOptions.Features"/>
        /// </summary>
        /// <param name="builder"></param>
        /// <returns>self</returns>
        public GridOptionsWrapper Features(Action<GridOptionsFeatureBuilder> builder)
        {
            var b = new GridOptionsFeatureBuilder();
            builder(b);
            this.Model.Features = b.Features;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}