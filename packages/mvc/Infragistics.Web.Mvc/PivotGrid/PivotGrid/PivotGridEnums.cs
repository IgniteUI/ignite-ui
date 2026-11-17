using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Specifies the direction of a sort operation.
    /// </summary>
    public enum ListSortDirection
    {
        /// <summary>
        /// Sorts in ascending order.
        /// </summary>
        Ascending = 0,
        /// <summary>
        /// Sorts in descending order.
        /// </summary>
        Descending = 1,
    }

    /// <summary>
    /// Specifies the igPivotDataSelector location inside the igPivotView.
    /// </summary>
    public enum PivotPanelLocation
    {
        /// <summary>
        /// Places the igPivotDataSelector to the left.
        /// </summary>
        Left = 0,
        /// <summary>
        /// Places the igPivotDataSelector to the left.
        /// </summary>
        Right = 1,
    }
}