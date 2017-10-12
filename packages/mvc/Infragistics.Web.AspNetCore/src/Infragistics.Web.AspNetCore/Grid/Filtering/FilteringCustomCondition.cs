using Microsoft.AspNetCore.Razor.TagHelpers;

namespace Infragistics.Web.Mvc
{
    #region FilteringCustomConditions
    /// <summary>
    /// Class defining custom condition properties
    /// </summary>
    public class FilteringCustomCondition : ModelBase
    {
        #region Public Properties

        /// <summary>
        /// Label to display for this condition
        /// </summary>
        public string LabelText
        {
            get { return GetString("labelText"); }
            set { SetString("labelText", value); }
        }

        /// <summary>
        /// The text to display in the editor when requireExpr is false
        /// </summary>
        public string ExpressionText
        {
            get { return GetString("expressionText"); }
            set { SetString("expressionText", value); }
        }

        /// <summary>
        /// Does this condition require the user to enter an expression
        /// </summary>
        public bool? RequireExpr
        {
            get { return GetBool("requireExpr"); }
            set { SetBool("requireExpr", value); }
        }

        /// <summary>
        /// Filter icon to display for this condition
        /// </summary>
        public string FilterImgIcon
        {
            get { return GetString("filterImgIcon"); }
            set { SetString("filterImgIcon", value); }
        }

        /// <summary>
        /// Filter function for this condition
        /// </summary>
        public string FilterFunc
        {
            get { return GetString("filterFunc"); }
            set { SetString("filterFunc", value); }
        }
        #endregion //Public Properties
    }
    #endregion //FilteringCustomConditions
}