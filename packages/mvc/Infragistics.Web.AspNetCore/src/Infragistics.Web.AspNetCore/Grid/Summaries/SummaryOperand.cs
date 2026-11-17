using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;


namespace Infragistics.Web.Mvc
{
    #region SummaryOperand
    /// <summary>
    /// class defining summary operand options 
    /// </summary>
    public class SummaryOperand : ModelBase
    {
        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        public SummaryOperand()
        { }
        #endregion

        #region Public Properties
        /// <summary>
        /// Sets the text of the summary method which is shown in 
        /// </summary>
        public string RowDisplayLabel
        {
            get { return GetString("rowDisplayLabel"); }
            set { SetString("rowDisplayLabel", value); }
        }

        /// <summary>
        /// Sets the Type of the summary operand - min, max, count, etc
        /// </summary>
        public SummaryFunction? Type
        {
            get { return GetStringEnum<SummaryFunction>("type"); }
            set { SetStringEnum<SummaryFunction>("type", value); }
        }

        /// <summary>
        /// Set whether current method is selected
        /// </summary>
        public bool? Active
        {
            get { return GetBool("active"); }
            set { SetBool("active", value); }
        }

        /// <summary>
        /// Order for column summaries
        /// </summary>
        public int? Order
        {
            get { return GetInt("order"); }
            set { SetInt("order", value); }
        }

        /// <summary>
        /// The format applied to the summary value
        /// </summary>
        public string Format
        {
            get { return GetString("format"); }
            set { SetString("format", value); }
        }

        /// <summary>
        /// Set custom client javascript function
        /// </summary>
        public string SummaryCalculator
        {
            // M.H. 27 Sept. 2011 Fix for bug #88717 - set the correct value for summary calculator
            get { return GetString("summaryCalculator"); }
            set { SetString("summaryCalculator", value); }
        }

        #endregion
    }
    #endregion
}