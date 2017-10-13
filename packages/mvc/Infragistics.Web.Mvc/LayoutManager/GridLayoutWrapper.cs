using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for the <see cref="GridLayoutModel"/>
    /// </summary>
    public class GridLayoutWrapper
    {
        #region Properties

        /// <summary>
        /// Gets or sets the <see cref="GridLayoutModel"/>.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        private GridLayoutModel Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="GridLayoutWrapper"/> class.
        /// </summary>
        /// <param name="gridLayoutModel">The grid layout model.</param>
        public GridLayoutWrapper(GridLayoutModel gridLayoutModel)
        {
            this.Model = gridLayoutModel;
        }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.Cols"/>.
        /// </summary>
        /// <param name="cols">The cols.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper Cols(int? cols)
        {
            this.Model.Cols = cols;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.Rows"/>.
        /// </summary>
        /// <param name="rows">The rows.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper Rows(int? rows)
        {
            this.Model.Rows = rows;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.ColumnWidth"/>.
        /// </summary>
        /// <param name="columnWidth">Width of the column.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper ColumnWidth(int? columnWidth)
        {
            this.Model.ColumnWidth = columnWidth;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.ColumnHeight"/>.
        /// </summary>
        /// <param name="columnHeight">Height of the column.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper ColumnHeight(int? columnHeight)
        {
            this.Model.ColumnHeight = columnHeight;
            return this;
        }

        /// <summary>
        /// See the <see cref="Infragistics.Web.Mvc.GridLayoutModel.ColumnWidth"/>
        /// </summary>
        /// <param name="columnsWidth">A list of strings representing the columns widths.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper ColumnWidth(List<string> columnsWidth)
        {
            this.Model.AddOption("columnWidth", columnsWidth);
            return this;
        }

        /// <summary>
        /// See the <see cref="Infragistics.Web.Mvc.GridLayoutModel.ColumnHeight"/>
        /// </summary>
        /// <param name="columnsHeight">A list of strings representing the columns heights.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper ColumnHeight(List<string> columnsHeight)
        {
            this.Model.AddOption("columnHeight", columnsHeight);
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.MarginTop"/>.
        /// </summary>
        /// <param name="marginTop">The margin top.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper MarginTop(int? marginTop)
        {
            this.Model.MarginTop = marginTop;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.MarginLeft"/>.
        /// </summary>
        /// <param name="marginLeft">The margin left.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper MarginLeft(int? marginLeft)
        {
            this.Model.MarginLeft = marginLeft;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.GridLayoutModel.AnimationDuration"/>
        /// </summary>
        /// <param name="animationDuration">Duration of the animation.</param>
        /// <returns>self</returns>
        public GridLayoutWrapper AnimationDuration(int? animationDuration)
        {
            this.Model.AnimationDuration = animationDuration;
            return this;
        }

        #endregion
    }
}