using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ComboGrouping"/> model.
    /// </summary>
    public class ComboGroupingWrapper
    {
        #region Properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public ComboGrouping Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// ComboGroupingWrapper constructor
        /// </summary>
        /// <param name="model"></param>
        public ComboGroupingWrapper(ComboGrouping model)
        {
            this.Model = model;
        }
        #endregion

        #region Setters
        /// <summary>
        /// <see cref="ComboGrouping.Key"/>
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public ComboGroupingWrapper Key(string key)
        {
            this.Model.Key = key;
            return this;
        }

        /// <summary>
        /// <see cref="ComboGrouping.Dir"/>
        /// </summary>
        /// <param name="direction"></param>
        /// <returns></returns>
        public ComboGroupingWrapper Dir(ComboGroupingDirection direction)
        {
            this.Model.Dir = direction;
            return this;
        }
        #endregion
    }
}