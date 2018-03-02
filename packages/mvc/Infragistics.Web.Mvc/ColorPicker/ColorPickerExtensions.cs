using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// HTML Helper extension methods for the igColorPicker control
    /// </summary>
    public partial class InfragisticsSuite<TModel>
    {
        #region Private igColorPicker extensions (MvcHtmlString helper)

        /// <summary>
        /// Setup main properties of the ColorPicker. 
        /// </summary>
        /// <remarks>No further method calls are required to render the control, because the return type is MvcHtmlString, which is a rendered HTML string.</remarks>
        /// <param name="colorPickerModel"></param>
        private MvcHtmlString SetupColorPicker(ColorPickerModel colorPickerModel)
        {
            ColorPickerRenderer renderer = new ColorPickerRenderer(this.Helper, colorPickerModel);
            return MvcHtmlString.Create(renderer.Render());
        }

        #endregion // Private igColorPicker extensions 

        #region Public igColorPicker extensions (MvcHtmlString)

        /// <summary>
        /// Accepts a model class and returns a string that will be rendered in the view.
        /// </summary>
        /// <remarks>No further method calls are required to render the control, because the return type is MvcHtmlString, which is a rendered HTML string.</remarks>
        /// <param name="colorPickerModel"></param>
        public MvcHtmlString ColorPicker(ColorPickerModel colorPickerModel)
        {
            if (colorPickerModel == null)
                throw new ArgumentNullException("colorPickerModel");

            return this.SetupColorPicker(colorPickerModel);
        }

        /// <summary>
        /// Accepts a model class and an id and returns a string that will be rendered in the view.
        /// </summary>
        /// <remarks>No further method calls are required to render the control, because the return type is MvcHtmlString, which is a rendered HTML string.</remarks>
        /// <param name="id"></param>
        /// <param name="colorPickerModel"></param>
        public MvcHtmlString ColorPicker(string id, ColorPickerModel colorPickerModel)
        {
            if (id == null)
                throw new ArgumentNullException("id");

            if (id == string.Empty)
                throw new ArgumentException(SR.GetString("Common_IdCannotBeEmpty"));

            if (colorPickerModel == null)
                throw new ArgumentNullException("colorPickerModel");

            colorPickerModel.ID = id;
            return this.SetupColorPicker(colorPickerModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <remarks>No further method calls are required to render the control, because the return type is MvcHtmlString, which is a rendered HTML string.</remarks>
        /// <param name="colorPickerModel"></param>
        /// <param name="htmlAttributes"></param>
        public MvcHtmlString ColorPicker(ColorPickerModel colorPickerModel, IDictionary<string, object> htmlAttributes)
        {
            if (colorPickerModel == null)
                throw new ArgumentNullException("colorPickerModel");

            colorPickerModel.HtmlAttributes = htmlAttributes;
            return this.SetupColorPicker(colorPickerModel);
        }

        /// <summary>
        /// Accepts a model class and HTML attributes and returns a string that will be rendered in the view.
        /// </summary>
        /// <remarks>No further method calls are required to render the control, because the return type is MvcHtmlString, which is a rendered HTML string.</remarks>
        /// <param name="colorPickerModel"></param>
        /// <param name="htmlAttributes"></param>
        public MvcHtmlString ColorPicker(ColorPickerModel colorPickerModel, object htmlAttributes)
        {
            if (colorPickerModel == null)
                throw new ArgumentNullException("colorPickerModel");

            colorPickerModel.HtmlAttributes = Helper.AnonymousObjectToAttributes(htmlAttributes);
            return this.SetupColorPicker(colorPickerModel);
        }

        #endregion // Public igColorPicker extensions (MvcHtmlString) 
        
        #region ColorPickerWrapper

        /// <summary>
        /// Helper to configure a ColorPicker widget.
        /// </summary>
        /// <returns>New instance of ColorPickerWrapper</returns>
        public ColorPickerWrapper ColorPicker()
        {
            return new ColorPickerWrapper(this.Helper);
        }

        /// <summary>
        /// Helper to configure a ColorPicker widget with respective id, colors, standardColors and htmlAttributes.
        /// </summary>
        /// <param name="id"></param>
        /// <param name="colors"></param>
        /// <param name="standardColors"></param>
        /// <param name="htmlAttributes"></param>
        /// <returns>New instance of ColorPickerWrapper</returns>
        public ColorPickerWrapper ColorPicker(string id = null, string[][] colors = null, string[] standardColors = null, IDictionary<string, object> htmlAttributes = null)
        {
            ColorPickerWrapper wrapper = ColorPicker();

            if (!string.IsNullOrEmpty(id))
                wrapper.ID(id);

            if (colors != null)
                wrapper.Colors(colors);

            if (standardColors != null)
                wrapper.StandardColors(standardColors);

            if (htmlAttributes != null)
                wrapper.HtmlAttributes(htmlAttributes);

            return wrapper;
        }
        
        #endregion // ColorPickerWrapper
    }
}