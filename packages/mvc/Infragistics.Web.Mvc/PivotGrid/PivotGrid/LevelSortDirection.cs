using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model containing a level sort direction.
    /// </summary>
    public class LevelSortDirection : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public LevelSortDirection()
        {
        }
        #endregion //Constructor

        #region Public Properties

        /// <summary>
        /// Gets or sets the unique name of the level.
        /// </summary>
        public string LevelUniqueName
        {
            get { return GetString("levelUniqueName"); }
            set { SetString("levelUniqueName", value); }
        }

        /// <summary>
        /// Gets or sets the sort direction.
        /// </summary>
        public ListSortDirection? SortDirection
        {
            get { return GetStringEnum<ListSortDirection>("sortDirection"); }
            set { SetStringEnum("sortDirection", value); }
        }

        #endregion //Public Properties
    }
}