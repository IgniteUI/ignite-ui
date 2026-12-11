using System;

namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
    /// child layout model interface
    /// </summary>
    public interface IListViewChildLayoutModel : IListViewModel
    {   
        /// <summary>
        /// key of the column layout
        /// </summary>
        string Key { get; set; }
    }
}