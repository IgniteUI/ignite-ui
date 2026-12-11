using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="PivotPanelSettingsBase"/> model.
    /// </summary>
    public abstract class PivotPanelSettingsBaseWrapper<T> where T : PivotPanelSettingsBase
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public T Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public PivotPanelSettingsBaseWrapper(T model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)
        /// <summary>
        /// Sets the pivot panel settings model <see cref="PivotPanelSettingsBase.Resizable"/>
        /// </summary>
        /// <param name="resizable"></param>
        /// <returns>self</returns>
        public PivotPanelSettingsBaseWrapper<T> Resizable(bool resizable)
        {
            this.Model.Resizable = resizable;
            return this;
        }

        /// <summary>
        /// Sets the pivot panel settings model <see cref="PivotPanelSettingsBase.Collapsible"/>
        /// </summary>
        /// <param name="collapsible"></param>
        /// <returns>self</returns>
        public PivotPanelSettingsBaseWrapper<T> Collapsible(bool collapsible)
        {
            this.Model.Collapsible = collapsible;
            return this;
        }

        /// <summary>
        /// Sets the pivot panel settings model <see cref="PivotPanelSettingsBase.Collapsed"/>
        /// </summary>
        /// <param name="collapsed"></param>
        /// <returns>self</returns>
        public PivotPanelSettingsBaseWrapper<T> Collapsed(bool collapsed)
        {
            this.Model.Collapsed = collapsed;
            return this;
        }

        /// <summary>
        /// Sets the pivot panel settings model <see cref="PivotPanelSettingsBase.Size"/>
        /// </summary>
        /// <param name="size"></param>
        /// <returns>self</returns>
        public PivotPanelSettingsBaseWrapper<T> Size(string size)
        {
            this.Model.Size = size;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}