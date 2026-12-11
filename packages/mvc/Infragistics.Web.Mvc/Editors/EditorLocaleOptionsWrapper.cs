using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{	
    /// <summary>
    /// Wrapper for <see cref="EditorLocaleOptions"/> model.
    /// </summary>
    public class EditorLocaleOptionsWrapper
    {
        #region Public properties
        private EditorLocaleOptions Model = new EditorLocaleOptions();
        /// <summary>
        /// A reference to the <see cref="EditorLocaleOptions"/> for this wrapper.
        /// </summary>
        public EditorLocaleOptions Locale
        {
            get
            {
                return this.Model;
            }
        }
        #endregion

        #region Setters (Chaining)
        /// <summary>
        /// <see cref="EditorLocaleOptionsWrapper.SpinUpperTitle"/>
        /// </summary>
        /// <param name="spinUpperTitle"></param>
        /// <returns></returns>
        public EditorLocaleOptionsWrapper SpinUpperTitle(string spinUpperTitle)
        {
            this.Model.SpinUpperTitle = spinUpperTitle;
            return this;
        }

        /// <summary>
        /// <see cref="EditorLocaleOptionsWrapper.SpinLowerTitle"/>
        /// </summary>
        /// <param name="spinLowerTitle"></param>
        /// <returns></returns>
        public EditorLocaleOptionsWrapper SpinLowerTitle(string spinLowerTitle)
        {
            this.Model.SpinLowerTitle = spinLowerTitle;
            return this;
        }

        /// <summary>
        /// <see cref="EditorLocaleOptionsWrapper.ButtonTitle"/>
        /// </summary>
        /// <param name="buttonTitle"></param>
        /// <returns></returns>
        public EditorLocaleOptionsWrapper ButtonTitle(string buttonTitle)
        {
            this.Model.ButtonTitle = buttonTitle;
            return this;
        }

        /// <summary>
        /// <see cref="EditorLocaleOptionsWrapper.ClearTitle"/>
        /// </summary>
        /// <param name="clearTitle"></param>
        /// <returns></returns>
        public EditorLocaleOptionsWrapper ClearTitle(string clearTitle)
        {
            this.Model.ClearTitle = clearTitle;
            return this;
        }

        /// <summary>
        /// <see cref="EditorLocaleOptionsWrapper.DatePickerButtonTitle"/>
        /// </summary>
        /// <param name="datePickerButtonTitle"></param>
        /// <returns></returns>
        public EditorLocaleOptionsWrapper DatePickerButtonTitle(string datePickerButtonTitle)
        {
            this.Model.DatePickerButtonTitle = datePickerButtonTitle;
            return this;
        }
        #endregion //Setters (Chaining)
    }
}