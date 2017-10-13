#region using
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.Extensions.Primitives;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;
using Infragistics.Web.Mvc.Framework;
#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Class describing options available for the Rating.
    /// </summary>
    public class RatingModel : LocalizationBaseModel
    {
        #region Constructor
        /// <summary>
        /// Create RatingModel
        /// </summary>
        public RatingModel()
        {
        }

        public RatingModel(IHtmlHelper htmlHelper) 
            : base(htmlHelper)
        {

        }
        #endregion // Constructor

        #region Public Properties
        /// <summary>
        /// Sets the ID of the rating.
        /// </summary>
        public string ID { get; set; }

        /// <summary>
        /// Sets the name of the hidden input element that will store the value.
        /// </summary>
        /// <remarks>
        /// <p class="body">If it is not set then the value of ID is used.</p>
        /// </remarks>
        public string InputName
        {
            get { return GetString("inputName"); }
            set { SetString("inputName", value); }
        }

        /// <summary>
        /// Sets custom attributes for main html element used by control
        /// </summary>
        /// <remarks>
        /// <p class="body">Dictionary of attributes passed to TagBuilder.MergeAttributes(value).</p>
        /// </remarks>
        [HtmlAttributeNotBound]
        public IDictionary<string, object> HtmlAttributes { get; set; }

        /// <summary>
        /// Sets value for control.
        /// </summary>
        /// <remarks>
        /// <p class="body">Value in range from 0 to 1. Default value in the widget is 0.</p>
        /// <p class="note">Note: If Value is set, then new value will have priority over value modified on client. Client value will not persist between postbacks.</p>
        /// </remarks>
        public double? Value
        {
            get { return GetDouble("value"); }
            set { SetDouble("value", value); }
        }

        /// <summary>
        /// Sets number of vote items.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is 5.</p>
        /// </remarks>
        public int? VoteCount
        {
            get { return GetInt("voteCount"); }
            set { SetInt("voteCount", value); }
        }

        /// <summary>
        /// Sets vertical orientation of control.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is false and control has horizontal orientation.</p>
        /// </remarks>
        public bool? Vertical
        {
            get { return GetBool("vertical"); }
            set { SetBool("vertical", value); }
        }

        /// <summary>
        /// Sets precision.
        /// </summary>
        /// <remarks>
        /// <p class="body">Exact, half or whole. Default value in the widget is Exact.</p>
        /// </remarks>
        public RatingPrecision? Precision
        {
            get { return GetStringEnum<RatingPrecision>("precision"); }
            set { SetStringEnum<RatingPrecision>("precision", value); }
        }

        /// <summary>
        /// Sets disabled state of control.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is false.</p>
        /// </remarks>
        public bool? Disabled
        {
            get { return GetBool("disabled"); }
            set { SetBool("disabled", value); }
        }

        /// <summary>
        /// Sets swaped direction from left to right or from top to bottom in case of vertical orientation.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is false.</p>
        /// </remarks>
        public bool? SwapDirection
        {
            get { return GetBool("swapDirection"); }
            set { SetBool("swapDirection", value); }
        }

        /// <summary>
        /// Sets option to enable control getting focus.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is true.</p>
        /// </remarks>
        public bool? Focusable
        {
            get { return GetBool("focusable"); }
            set { SetBool("focusable", value); }
        }

        /// <summary>
        /// Sets width of vote item in pixels.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is not set and width is defined by css classes.</p>
        /// </remarks>
        public int? VoteItemWidth
        {
            get { return GetInt("voteWidth"); }
            set { SetInt("voteWidth", value); }
        }

        /// <summary>
        /// Sets height of vote item in pixels.
        /// </summary>
        /// <remarks>
        /// <p class="body">Default value in the widget is not set and height is defined by css classes.</p>
        /// </remarks>
        public int? VoteItemHeight
        {
            get { return GetInt("voteHeight"); }
            set { SetInt("voteHeight", value); }
        }

        /// <summary>
        /// Sets option to use percentage units or vote-number units for the Value and HoverValue.
        /// </summary>
        /// <remarks>
        /// <p class="body">True: the percent (from 0 to 1) is used for value. False: the value is measured in number of votes. Default value in the widget is true.</p>
        /// </remarks>
        public bool? ValueAsPercent
        {
            get { return GetBool("valueAsPercent"); }
            set { SetBool("valueAsPercent", value); }
        }

        /// <summary>
        /// Sets number of decimal places used to round value.
        /// </summary>
        /// <remarks>
        /// <p class="body">To disable rounding that property should be set to -1. Default value in the widget is 3.</p>
        /// </remarks>
        public int? RoundedDecimalPlaces
        {
            get { return GetInt("roundedDecimalPlaces"); }
            set { SetInt("roundedDecimalPlaces", value); }
        }

        /// <summary>
        /// Sets theme for control.
        /// Note: in order for that option to have effect, the css classes with "theme" selectors should be available for page.
        /// </summary>
        public string Theme
        {
            get { return GetString("theme"); }
            set { SetString("theme", value); }
        }

        /// <summary>
        /// Sets part of vote-size, which is considered as zero value.			
        /// </summary>
        /// <remarks>
        /// <p class="body">It has effect only when precision is set to "half" or "whole".
        /// If user clicks between edge of the first vote and (sizeOfVote * precisionZeroVote), then value is set to 0. Same is applied for mouseover as well.
        /// Default is 0.25.</p>
        /// </remarks>
        public double? PrecisionZeroVote
        {
            get { return GetDouble("precisionZeroVote"); }
            set { SetDouble("precisionZeroVote", value); }
        }

        /// <summary>
        /// Sets model for custom css classes for vote-item at particular index.
        /// </summary>
        public List<RatingVoteCSS> CssVotes
        {
            get { return GetModel<RatingVoteCSSListHelperModel>("cssVotes").List; }
            set { SetModel<RatingVoteCSSListHelperModel>("cssVotes", new RatingVoteCSSListHelperModel(value)); }
        }
        #endregion // Public Properties

        #region Properties: ValidatorOptions
        /// <summary>
        /// Sets validator options.
        /// Note: this option will have effect only when application registers ig.ui.validator.js and ig.ui.validator.css.
        /// </summary>
        [HtmlAttributeNotBound]
        public EditorValidatorOptions ValidatorOptions
        {
            get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
            set { SetModel("validatorOptions", value); }
        }
        #endregion

        #region GetClientValue
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="request">Reference to HttpRequest</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static double? GetClientValue(HttpRequest request, string name)
        {
            IQueryCollection names = request.Query;
            return StrToNum((names == null) ? new StringValues() : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="controller">Reference to controller</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static double? GetClientValue(Controller controller, string name)
        {
            if (controller == null || controller.Request == null)
                return null;
            IQueryCollection names = (IQueryCollection)controller.Request.Query;
            return StrToNum((names == null) ? new StringValues() : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static double? GetClientValue(IHtmlHelper helper, string name)
        {
            return StrToNum(RatingModel.StringFromClient(helper, name));
        }
        private static double? StrToNum(string str)
        {
            if (str == null)
                return null;
            if (str.Length > 0 && str != "null")
            {
                double convertedValue;
                if (ConvertUtils.TryChangeType(str, out convertedValue))
                    return convertedValue;
            }
            return null;
        }
        #endregion

        #region StringFromClient
        private static string StringFromClient(IHtmlHelper helper, string name)
        {
            IQueryCollection names = null;
            object request = null;
            if (helper != null && helper.ViewContext != null && helper.ViewContext.HttpContext != null)
                request = helper.ViewContext.HttpContext.Request;
            if (request == null && helper.ViewContext.HttpContext != null)
                request = helper.ViewContext.HttpContext.Request;
            if (request is HttpRequest)
                names = ((HttpRequest)request).Query;
            else if (request is HttpRequest)
                names = ((HttpRequest)request).Query;
            return (names == null) ? new StringValues() : names[name];
        }
        #endregion

        #region Internal Properties
        internal string ServerDecimalSeparator
        {
            get { return GetString("_vsFormat"); }
            set { SetString("_vsFormat", value); }
        }
        #endregion // Internal Properties
    }
}