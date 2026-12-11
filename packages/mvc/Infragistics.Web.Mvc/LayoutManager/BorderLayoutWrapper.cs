using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="BorderLayoutModel"/>
    /// </summary>
    public class BorderLayoutWrapper
    {
        #region Properties 

        /// <summary>
        /// Gets or sets the <see cref="BorderLayoutModel"/>.
        /// </summary>
        /// <value>
        /// The model.
        /// </value>
        private BorderLayoutModel Model { get; set; }

        #endregion

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="BorderLayoutWrapper"/> class.
        /// </summary>
        /// <param name="borderLayoutModel">The border layout model.</param>
        public BorderLayoutWrapper(BorderLayoutModel borderLayoutModel)
        {
            this.Model = borderLayoutModel;
        }

        #endregion

        #region Setters

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.ShowHeader"/>.
        /// </summary>
        /// <param name="showHeader">The show header.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper ShowHeader(bool? showHeader)
        {
            this.Model.ShowHeader = showHeader;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.ShowFooter"/>.
        /// </summary>
        /// <param name="showFooter">The show footer.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper ShowFooter(bool? showFooter)
        {
            this.Model.ShowFooter = showFooter;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.ShowLeft"/>.
        /// </summary>
        /// <param name="showLeft">The show left.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper ShowLeft(bool? showLeft)
        {
            this.Model.ShowLeft = showLeft;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.ShowRight"/>.
        /// </summary>
        /// <param name="showRight">The show right.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper ShowRight(bool? showRight)
        {
            this.Model.ShowRight = showRight;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.LeftWidth"/>.
        /// </summary>
        /// <param name="leftWidth">Width of the left.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper LeftWidth(string leftWidth)
        {
            this.Model.LeftWidth = leftWidth;
            return this;
        }

        /// <summary>
        /// Sets the <see cref="Infragistics.Web.Mvc.BorderLayoutModel.RightWidth"/>.
        /// </summary>
        /// <param name="rightWidth">Width of the right.</param>
        /// <returns>self</returns>
        public BorderLayoutWrapper RightWidth(string rightWidth)
        {
            this.Model.RightWidth = rightWidth;
            return this;
        }

        #endregion
    }
}