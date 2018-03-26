#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// class used to wrap the ColumnEditingSettingBase, so that methods with the same names as props can be exposed
	/// and we can configure the MVC igGrid via Lambda expressions in the View
	/// </summary>
	public abstract class ColumnEditingSettingWrapperBase<T, TOut>
	    where T : ColumnEditingSettingBase, new()
        where TOut : ColumnEditingSettingWrapperBase<T, TOut>
    {
		#region Members
		protected T s = new T();
		#endregion

		#region Setting
		/// <summary>
		/// returns the wrapped object
		/// </summary>
		public T Setting
		{
			get
			{
				return this.s;
			}
		}
        #endregion

        #region Wrapped methods
        /// <summary>
        /// the custom type of editor for cells in column
        /// </summary>
        /// <param name="type">type of editor</param>
        /// <returns>this</returns>
        public TOut EditorType(ColumnEditorType type)
		{
			this.s.EditorType = type;
			return this as TOut;
		}

        /// <summary>
        /// <see cref="ColumnEditingSettingBase.EditorProvider"/>
        /// </summary>
        /// <param name="provider">provider instance to use</param>
        /// <returns></returns>
        public TOut EditorProvider(string provider)
		{
			this.s.EditorProvider = provider;
			return this as TOut;
		}

        /// <summary>
        /// The options for editor. That should include pairs of specific option and its value in javascript format for an object. Name of option and value should be separated by the ":" character and pairs should be separated by the "," character.
        /// </summary>
        /// <param name="options">Options for editor.<br></br>
        /// Example for mask editor: "inputMask:'(000) 000-0000'"<br></br>
        /// Example for numeric editor: "button:'spin',maxValue:1000,minValue:0"
        /// </param>
        /// <returns></returns>
        public TOut EditorOptions(string options)
        {
            this.s.EditorOptions = options;
            return this as TOut;
        }

        /// <summary>
        /// <see cref="ColumnSetting.ColumnKey" />
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public TOut ColumnKey(string key)
        {
            this.s.ColumnKey = key;
            return this as TOut;
        }

        /// <summary>
        /// Create an instance of a given wrapper class and execute a given action on it.
        /// </summary>
        /// <param name="wrapperAction">Action to be executed.</param>
        /// <param name="param">Param to be passed to wrapper constructor.</param>
        /// <typeparam name="T1">Type of the wrapper.</typeparam>
        protected TOut ExecuteWrapperAction<T1>(Action<T1> wrapperAction, object param)
        {
            T1 wrapper = (T1)Activator.CreateInstance(typeof(T1), param);
            wrapperAction(wrapper);
            return this as TOut;
        }
		#endregion
	}
}