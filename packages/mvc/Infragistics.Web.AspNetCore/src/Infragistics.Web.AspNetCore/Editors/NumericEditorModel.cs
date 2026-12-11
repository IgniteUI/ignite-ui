#region using
using System;

using System.Text;

using System.Collections;
using System.Collections.Generic;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Model used by NumericEditor.
    /// </summary>
    public class NumericEditorModel : TextEditorModel
    {
        public NumericEditorModel() :
            base()
        {

        }
        public NumericEditorModel(IHtmlHelper htmlHelper) :
            base(htmlHelper)
        {
        }


        #region Public Properties
        /// <summary>
        /// Sets gets custom regional settings for editor.
        /// Note: If it is string, then $.ig.regional[stringValue] is assumed and should be availble on the client.
        /// </summary>
        public new object Regional
        {
            get { return this.GetValue<object>("regional"); }
            set { this.SetValue<object>("regional", value); }
        }

        /// <summary>
        /// Sets gets the character, which is used as negative sign.
        /// Note: This option has priority over possible regional settings.
        /// </summary>
        public char? NegativeSign
        {
            get { return this.GetChar("negativeSign"); }
            set { this.SetChar("negativeSign", value); }
        }

        /// <summary>
        /// Sets the string, which is used as negative pattern. The "n" flag represents the value of number. The "-" and "()" flags are static part of pattern.
        /// Note: This option has priority over possible regional settings.
        /// </summary>
        public string NegativePattern
        {
            get { return this.GetString("negativePattern"); }
            set { this.SetString("negativePattern", value); }
        }

        /// <summary>
        /// Sets the minimum value which can be entered in editor by end user.
        /// </summary>
        public double? MinValue
        {
            get { return this.GetDouble("minValue"); }
            set { this.SetDouble("minValue", NumericEditorModel.FixNumber(value)); }
        }

        /// <summary>
        /// Sets the maximum value which can be entered in editor by end user.
        /// </summary>
        public double? MaxValue
        {
            get { return this.GetDouble("maxValue"); }
            set { this.SetDouble("maxValue", NumericEditorModel.FixNumber(value)); }
        }

        /// <summary>
        /// Sets the maximum number of decimal places which are used in display mode(no focus).
        /// Note: this option has priority over possible regional settings.
        /// </summary>
        public int? MaxDecimals
        {
            get { return this.GetInt("maxDecimals"); }
            set { this.SetInt("maxDecimals", value); }
        }

        /// <summary>
        /// Sets the minimum number of decimal places which are used in display (no focus) state. If number of digits in fractional part of number is less than the value of this option, then the "0" characters are used to fill missing digits.
        /// Note: this option has priority over possible regional settings.
        /// </summary>
        public int? MinDecimals
        {
            get { return this.GetInt("minDecimals"); }
            set { this.SetInt("minDecimals", value); }
        }

        /// <summary>
        /// Sets type of value returned by the get of value() method. That also affects functionality of the set value(val) method and the copy/paste operations of browser.
        /// </summary>
        [HtmlAttributeName("ig-data-mode")]
        public NumericEditorDataMode? DataMode
        {
            get { return GetStringEnum<NumericEditorDataMode>("dataMode"); }
            set { SetStringEnum<NumericEditorDataMode>("dataMode", value); }
        }

        /// <summary>
        /// Sets the character, which is used as decimal separator.
        /// Note: this option has priority over possible regional settings.
        /// </summary>
        public char? DecimalSeparator
        {
            get { return this.GetChar("decimalSeparator"); }
            set { this.SetChar("decimalSeparator", value); }
        }

        /// <summary>
        /// Sets the character, which is used as separator for groups (like thousands).
        /// That option has effect only in display mode(no focus).
        /// Note: this option has priority over possible regional settings.
        /// </summary>
        public string GroupSeparator
        {
            get { return this.GetString("groupSeparator"); }
            set { this.SetString("groupSeparator", value); }
        }

        /// <summary>
        /// Sets support for E-power format in edit mode.
        /// If that option is set, then numeric value appears as a string with possible E-power flag. In edit mode the "E" or "e" character can be entered as well.
        /// Notes: The "+" character is not supported in edit mode. 
        /// </summary>
        public NumericEditorScientificFormat? ScientificFormat
        {
            get 
            {
                string value = GetString("scientificFormat");
                switch (value)
                {
                    case "E":
                        return NumericEditorScientificFormat.E;
                    case "E+":
                        return NumericEditorScientificFormat.EPlus;
                    case "e":
                        return NumericEditorScientificFormat.e;
                    case "e+":
                        return NumericEditorScientificFormat.ePlus;
                    default:
                        return null;
                }
            }
            set 
            {
                string strVal;
                switch (value)
                {
                    case NumericEditorScientificFormat.E:
                        strVal = "E";
                        break;
                    case NumericEditorScientificFormat.EPlus:
                        strVal = "E+";
                        break;
                    case NumericEditorScientificFormat.e:
                        strVal = "e";
                        break;
                    case NumericEditorScientificFormat.ePlus:
                        strVal = "e+";
                        break;
                    default:
                        strVal = null;
                        break;
                }
                SetString("scientificFormat", strVal);
            }
        }

        /// <summary>
        /// Sets delta-value which is used to increment or decrement value in editor on spin events. If value is set to negative value an exception is thrown. 
        /// Non integer value is supported only for dataMode double and float.
        /// </summary>
        public double SpinDelta
        {
            get { return this.GetValue<double>("spinDelta"); }
            set { this.SetValue<double>("spinDelta", value); }
        }

        /// <summary>
        /// Sets ability to automatically set value in editor to opposite limit, when spin action reached minimum or maximum limit.
        /// </summary>
        public new bool SpinWrapAround
        {
            get { return this.GetValue<bool>("spinWrapAround"); }
            set { this.SetValue<bool>("spinWrapAround", value); }
        }

        /// <summary>
        /// Sets the number of digits in groups (separated by group/thousand separators).
        /// Note: this option has priority over possible regional settings.
        /// </summary>
        public int[] Groups
        {
            get
            {
                return GetGroupsJSLiteral("groups");
            }
            set
            {
                SetGroupsJSLiteral("groups", value);
            }
        }

        /// <summary>
        /// Sets whether the last decimal place will be rounded, when the maxDecimal option is defined and applied.
        /// </summary>
        public new bool RoundDecimals
        {
            get { return this.GetValue<bool>("roundDecimals"); }
            set { this.SetValue<bool>("roundDecimals", value); }
        }

        /// <summary>
        /// The name of the widget this model will instantiate.
        /// </summary>
        public override string WidgetName
        {
            get { return "igNumericEditor"; }
        }

        /// <summary>
        /// The base string that will be used to auto-generate ID of the widget if the <see cref="BaseEditorModel.ID"/> option is not set.
        /// </summary>
        public override string WidgetIdBase
        {
            get { return "NumericEditor"; }
        }

        #endregion // Public Properties

        #region GetClientValue
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="request">Reference to HttpRequest</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static new double? GetClientValue(HttpRequest request, string name)
        {
            IQueryCollection names = request.Query;
            return StrToNum((names == null) ? new Microsoft.Extensions.Primitives.StringValues() : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="controller">Reference to controller</param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static new double? GetClientValue(Controller controller, string name)
        {
            if (controller == null || controller.Request == null)
                return null;
            IQueryCollection names = controller.Request.Query;
            return StrToNum((names == null) ? new Microsoft.Extensions.Primitives.StringValues("") : names[name]);
        }
        /// <summary>
        /// Get value from client
        /// </summary>
        /// <param name="helper"></param>
        /// <param name="name">Name of field</param>
        /// <returns>Client value or null</returns>
        public static new double? GetClientValue(HtmlHelper helper, string name)
        {
            return StrToNum(TextEditorModel.StringFromClient(helper, name));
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

        #region FixNumber
        internal static double? FixNumber(double? number)
        {
            if (number == null)
                return number;
            double dbl = (double)number;
            if (double.IsNaN(dbl))
                return null;
            if (double.IsNegativeInfinity(dbl))
                return -double.MaxValue;
            if (double.IsInfinity(dbl))
                return double.MaxValue;
            return number;
        }
        #endregion // FixNumber

        #region Groups Accessors

        internal int[] GetGroupsJSLiteral(string modelProperty)
        {
            string str = this.GetJSLiteral(modelProperty);
            if (string.IsNullOrEmpty(str))
                return null;
            string[] groups = str.Substring(1, str.Length - 2).Split(',');
            int i = groups.Length;
            int[] val = new int[i];
            while (i-- > 0)
                val[i] = int.Parse(groups[i]);
            return val;
        }

        internal void SetGroupsJSLiteral(string modelProperty, int[] value)
        {
            int i = -1, len = value == null ? 0 : value.Length;
            string val = len == 0 ? null : "[";
            while (++i < len)
            {
                if (i > 0)
                    val += ",";
                val += value[i];
            }
            if (len > 0)
                val += "]";
            this.SetJSLiteral(modelProperty, val);
        }
        #endregion //Groups Accessors
    }
}