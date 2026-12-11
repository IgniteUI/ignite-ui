using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    #region GridSelectionWrapper
    /// <summary>
    /// wrapper around the grid sorting object. exposes all properties as methods which return the same object in order to preserve chaining
    /// and implement the Fluent pattern
    /// </summary>
	public class GridSelectionWrapper : BaseGridSelectionWrapper<GridSelection, GridSelectionWrapper>
    {

    }
    #endregion // GridSortingWrapper
}