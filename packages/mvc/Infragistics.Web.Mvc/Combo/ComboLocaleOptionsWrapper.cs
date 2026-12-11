using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Wrapper for <see cref="ComboLocaleOptions"/> model.
    /// </summary>
    public class ComboLocaleOptionsWrapper
    {
        #region Public properties
        private ComboLocaleOptions Model = new ComboLocaleOptions();
        /// <summary>
        /// A reference to the <see cref="ComboLocaleOptions"/> for this wrapper.
        /// </summary>
        public ComboLocaleOptions Locale
        {
            get
            {
                return this.Model;
            }
        }
        #endregion

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="ComboLocaleOptionsWrapper.ClearButtonTitle"/>
        /// </summary>
        /// <param name="clearButtonTitle"></param>
        /// <returns></returns>
        public ComboLocaleOptionsWrapper ClearButtonTitle(string clearButtonTitle)
        {
            this.Model.ClearButtonTitle = clearButtonTitle;
            return this;
        }

        /// <summary>
        /// <see cref="ComboLocaleOptionsWrapper.DropDownButtonTitle"/>
        /// </summary>
        /// <param name="dropDownButtonTitle"></param>
        /// <returns></returns>
        public ComboLocaleOptionsWrapper DropDownButtonTitle(string dropDownButtonTitle)
        {
            this.Model.DropDownButtonTitle = dropDownButtonTitle;
            return this;
        }

        /// <summary>
        /// <see cref="ComboLocaleOptionsWrapper.NoMatchFoundText"/>
        /// </summary>
        /// <param name="noMatchFoundText"></param>
        /// <returns></returns>
        public ComboLocaleOptionsWrapper NoMatchFoundText(string noMatchFoundText)
        {
            this.Model.NoMatchFoundText = noMatchFoundText;
            return this;
        }

        /// <summary>
        /// <see cref="ComboLocaleOptionsWrapper.PlaceHolder"/>
        /// </summary>
        /// <param name="placeHolder"></param>
        /// <returns></returns>
        public ComboLocaleOptionsWrapper PlaceHolder(string placeHolder)
        {
            this.Model.PlaceHolder = placeHolder;
            return this;
        }

        #endregion //Setters (Chaining)
    }
}