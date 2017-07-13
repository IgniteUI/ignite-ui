#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc
{
    #region ColumnSetting
    /// <summary>
    /// Base class for colmn settings
    /// </summary>
    public abstract class ColumnSetting : ModelBase
    {
        #region Constructor
        /// <summary>
        /// creates a new column setting with default values
        /// </summary>
        public ColumnSetting()
        {
            this.ColumnIndex = -1;
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// the column Key (dataey)
        /// </summary>
        public string ColumnKey 
        {
            get { return GetString("columnKey"); }
            set { SetString("columnKey", value); }
        }
        /// <summary>
        /// the column index 
        /// </summary>
        public int? ColumnIndex 
        {
            get { return GetInt("columnIndex"); }
            set { SetInt("columnIndex", value); }
        }
        #endregion // Properties
    }
    #endregion // ColumnSetting
}