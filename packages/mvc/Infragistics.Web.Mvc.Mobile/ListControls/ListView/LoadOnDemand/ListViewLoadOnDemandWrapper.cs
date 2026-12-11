#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewLoadOnDemandWrapper
	/// <summary>
	/// wrapper around the ListViewLoadOnDemandWrapper class
    /// </summary>
    public class ListViewLoadOnDemandWrapper
    {
        #region Members
		private ListViewLoadOnDemand lod = new ListViewLoadOnDemand();
        #endregion //Members

        #region Chained methods
        /// <summary>
        /// <see cref="ListViewLoadOnDemand.PageSize"/>
        /// </summary>
        /// <param name="pageSize"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper PageSize(int pageSize)
        {
            lod.PageSize = pageSize;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewLoadOnDemand.RecordCountKey"/>
        /// </summary>
        /// <param name="recordCountKey"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper RecordCountKey(string recordCountKey)
        {
            lod.RecordCountKey = recordCountKey;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewLoadOnDemand.PageSizeUrlKey"/>
        /// </summary>
        /// <param name="pageSizeUrlKey"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper PageSizeUrlKey(string pageSizeUrlKey)
        {
            lod.PageSizeUrlKey = pageSizeUrlKey;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewLoadOnDemand.PageIndexUrlKey"/>
        /// </summary>
        /// <param name="pageIndexUrlKey"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper PageIndexUrlKey(string pageIndexUrlKey)
        {
            lod.PageIndexUrlKey = pageIndexUrlKey;
            return this;
        }

        /// <summary>
        /// <see cref="ListViewLoadOnDemand.Type"/>
        /// </summary>
        /// <param name="type"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper Type(OpType type)
        {
            lod.Type = type;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewLoadOnDemand.Mode"/>
		/// </summary>
		/// <param name="mode"></param>
		/// <returns></returns>
		public ListViewLoadOnDemandWrapper Mode(LoadOnDemandMode mode)
		{
			lod.Mode = mode;
			return this;
		}

		/// <summary>
		/// <see cref="ListViewLoadOnDemand.AutoHideButtonAtEnd"/>
        /// </summary>
		/// <param name="autoHideButtonAtEnd"></param>
        /// <returns></returns>
		public ListViewLoadOnDemandWrapper AutoHideButtonAtEnd(bool autoHideButtonAtEnd)
        {
			lod.AutoHideButtonAtEnd = autoHideButtonAtEnd;
            return this;
        }


        /// <summary>
        /// <see cref="ListViewLoadOnDemand.TotalRecordsCount"/>
        /// </summary>
        /// <param name="totalRecordsCount"></param>
        /// <returns></returns>
        public ListViewLoadOnDemandWrapper TotalRecordsCount(int totalRecordsCount)
        {
            lod.TotalRecordsCount = totalRecordsCount;
            return this;
        }

		/// <summary>
		/// <see cref="ListViewLoadOnDemand.LoadButtonTheme"/>
		/// </summary>
		/// <param name="loadButtonTheme"></param>
		/// <returns></returns>
		public ListViewLoadOnDemandWrapper LoadButtonTheme(string loadButtonTheme)
		{
			lod.LoadButtonTheme = loadButtonTheme;
			return this;
		}
        #endregion //Chained methods

		#region Reference to the ListViewLoadOnDemand object
		/// <summary>
		/// <see cref="ListViewLoadOnDemand"/>
        /// </summary>
        public ListViewLoadOnDemand LoadOnDemand
        {
            get
            {
                return this.lod;
            }
		}
		#endregion //Reference to the ListViewLoadOnDemand object
	}
	#endregion //ListViewLoadOnDemandWrapper
}