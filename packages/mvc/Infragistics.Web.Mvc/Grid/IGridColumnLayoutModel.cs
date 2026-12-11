using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// columnlayout model interface
    /// </summary>
    public interface IGridColumnLayoutModel
    {   
        /// <summary>
        /// key of the column layout
        /// </summary>
        string Key { get; set; }
    }
}