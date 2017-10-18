#region using
using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Razor.TagHelpers;

#endregion

namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Rating editor options for column updating.
    /// </summary>
    public class ColumnUpdatingRatingEditorOptions : ModelBase
    {
        #region Properties
        /// <summary>
        /// Set number of votes/stars in editor.
        /// </summary>
        public int? VoteCount
        {
            get { return GetInt("voteCount"); }
            set { SetInt("voteCount", value); }
        }

        /// <summary>
        /// Set percent or vote number to measure value.
        /// </summary>
        public bool? ValueAsPercent
        {
            get { return GetBool("valueAsPercent"); }
            set { SetBool("valueAsPercent", value); }
        }

        /// <summary>
        /// Set direction (left to right or right to left) of selected and hovered votes.
        /// </summary>
        public bool? SwapDirection
        {
            get { return GetBool("swapDirection"); }
            set { SetBool("swapDirection", value); }
        }

        /// <summary>
        /// Set spin buttons or custom button.
        /// </summary>
        public RatingPrecision? Precision
        {
            get { return GetStringEnum<RatingPrecision>("precision"); }
            set { SetStringEnum<RatingPrecision>("precision", value); }
        }

        /// <summary>
        /// Sets validation options.
        /// </summary>
        [HtmlAttributeNotBound]
        public EditorValidatorOptions ValidatorOptions
        {
            get { return GetModel<EditorValidatorOptions>("validatorOptions"); }
            set { SetModel("validatorOptions", value); }
        }
        #endregion
    }
}