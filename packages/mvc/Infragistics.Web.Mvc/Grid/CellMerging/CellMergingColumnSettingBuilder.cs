#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region CellMergingColumnSettingBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the CellMergingColumnSetting collection in the MVC View
	/// </summary>
	/// <typeparam name="T"></typeparam>
	public class CellMergingColumnSettingBuilder<T> : ICollection<CellMergingColumnSetting> where T : class
    {
        #region Members
        private List<CellMergingColumnSetting> settings = new List<CellMergingColumnSetting>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<CellMergingColumnSetting> Settings
        {
            get
            {
                return this.settings;
            }
        }
		#endregion // Settings

		#region  Chained Methods
		/// <summary>
		/// returns an object of CellMergingColumnSettingWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public CellMergingColumnSettingWrapper ColumnSetting()
        {
            var cellMergingColumnSettingWrapper = new CellMergingColumnSettingWrapper();
            settings.Add(cellMergingColumnSettingWrapper.Setting);
            return cellMergingColumnSettingWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<CellMergingColumnSetting> GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return settings.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<CellMergingColumnSetting>.Add(CellMergingColumnSetting s)
        {
            settings.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<CellMergingColumnSetting>.Clear()
        {
            settings.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<CellMergingColumnSetting>.Remove(CellMergingColumnSetting s)
        {
            return settings.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<CellMergingColumnSetting>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<CellMergingColumnSetting>.Count
        {
            get
            {
                return settings.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<CellMergingColumnSetting>.Contains(CellMergingColumnSetting s)
        {
            return settings.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<CellMergingColumnSetting>.CopyTo(CellMergingColumnSetting[] array, int arrayIndex)
        {
            settings.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
	}
	#endregion //CellMergingColumnSettingBuilder
}