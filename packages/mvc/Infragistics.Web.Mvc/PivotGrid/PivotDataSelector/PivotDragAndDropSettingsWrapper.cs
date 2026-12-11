using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="PivotDragAndDropSettings"/> model.
    /// </summary>
    public class PivotDragAndDropSettingsWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public PivotDragAndDropSettings Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public PivotDragAndDropSettingsWrapper(PivotDragAndDropSettings model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the pivot drag and drop settings model <see cref="PivotDragAndDropSettings.AppendTo"/>
        /// </summary>
        /// <param name="appendTo"></param>
        /// <returns>self</returns>
        public PivotDragAndDropSettingsWrapper AppendTo(string appendTo)
        {
            this.Model.AppendTo = appendTo;
            return this;
        }

        /// <summary>
        /// Sets the pivot drag and drop settings model <see cref="PivotDragAndDropSettings.Containment"/>
        /// </summary>
        /// <param name="containment"></param>
        /// <returns>self</returns>
        public PivotDragAndDropSettingsWrapper Containment(string containment)
        {
            this.Model.Containment = containment;
            return this;
        }

        /// <summary>
        /// Sets the pivot drag and drop settings model <see cref="PivotDragAndDropSettings.ZIndex"/>
        /// </summary>
        /// <param name="zIndex"></param>
        /// <returns>self</returns>
        public PivotDragAndDropSettingsWrapper ZIndex(int? zIndex)
        {
            this.Model.ZIndex = zIndex;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}