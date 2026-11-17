using Infragistics.Web.Mvc.Framework;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the ColorPicker.
    /// </summary>
    public class ColorPickerModel : ModelWidgetBase
    {
        #region Constructor

        /// <summary>
        /// Create ColorPickerModel
        /// </summary>
        public ColorPickerModel()
        {

        }

        #endregion // Constructor 

        #region Members

        private string[][] _colors;
        private string[] _standardColors;

        #endregion // Members 

        #region Public properties
        
        /// <summary>
        /// Sets the ID of the color picker.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
        /// </summary>
        public IDictionary<string, object> HtmlAttributes { get; set; }
        
        /// <summary>
        /// Gets/Sets the default colors. Default colors are the ones displayed in the upper table of the color picker.
        /// The array should contain arrays that contain the color values for every next row.
        /// </summary>
        public string[][] Colors
        {
            get
            {
                return this._colors;
            }
            set
            {
                this._colors = value;

                string str = string.Empty;
                if (value != null)
                {
                    str = JsonConvert.SerializeObject(value);
                }

                this.SetJSLiteral("colors", (str.Length == 0) ? "null" : str);
            }
        }

        /// <summary>
        /// Gets/Sets the standard colors. Standard colors are the ones displayed in the color picker bottom,
        /// visually separated from the default colors. The array should contain the color values.
        /// </summary>
        public string[] StandardColors
        {
            get
            {
                return this._standardColors;
            }
            set
            {
                this._standardColors = value;

                string str = string.Empty;
                if (value != null)
                {
                    str = JsonConvert.SerializeObject(value);
                }

                this.SetJSLiteral("standardColors", (str.Length == 0) ? "null" : str);
            }
        }

        #endregion // Public properties 
    }
}