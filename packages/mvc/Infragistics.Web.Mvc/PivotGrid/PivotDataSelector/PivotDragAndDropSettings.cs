using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing the settings for the Drag and Drop functionality.
    /// </summary>
    public class PivotDragAndDropSettings : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public PivotDragAndDropSettings()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets which element the draggable helper should be appended to while dragging.
        /// </summary>
        public string AppendTo
        {
            get { return GetJSLiteral("appendTo"); }
            set { SetJSLiteral("appendTo", value); }
        }

        /// <summary>
        /// Gets or sets the containment for the drag helper.
        /// </summary>
        public string Containment
        {
            get { return GetJSLiteral("containment"); }
            set { SetJSLiteral("containment", value); }
        }
        
        /// <summary>
        /// Gets or sets the z-index that will be set for the drag helper.
        /// </summary>
        public int? ZIndex
        {
            get { return GetInt("zIndex"); }
            set { SetInt("zIndex", value); }
        }
        #endregion //Public Properties
    }
}