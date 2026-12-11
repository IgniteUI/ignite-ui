using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="LevelSortDirection"/> model.
    /// </summary>
    public class LevelSortDirectionWrapper
    {
        #region Public properties
        /// <summary>
        /// A reference to the model for this wrapper.
        /// </summary>
        public LevelSortDirection Model { get; set; }
        #endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="model"></param>
        public LevelSortDirectionWrapper(LevelSortDirection model)
        {
            this.Model = model;
        }
        #endregion //Constructor

        #region Setters (Chaining)

        /// <summary>
        /// Sets the level sort direction model <see cref="LevelSortDirection.LevelUniqueName"/>
        /// </summary>
        /// <param name="levelUniqueName"></param>
        /// <returns>self</returns>
        public LevelSortDirectionWrapper LevelUniqueName(string levelUniqueName)
        {
            this.Model.LevelUniqueName = levelUniqueName;
            return this;
        }

        /// <summary>
        /// Sets the level sort direction model <see cref="LevelSortDirection.SortDirection"/>
        /// </summary>
        /// <param name="sortDirection"></param>
        /// <returns>self</returns>
        public LevelSortDirectionWrapper SortDirection(ListSortDirection? sortDirection)
        {
            this.Model.SortDirection = sortDirection;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}