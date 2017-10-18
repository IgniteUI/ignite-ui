using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.Sorting
{
    /// <summary>
    /// Class defining Sorting locale related options
    /// </summary>
    public class SortingLocale : ModelBase
    {
        /// <summary>
        ///Modal dialog SortBy button text
        /// </summary>
        public string ModalDialogSortByButtonText
        {
            get { return GetString("modalDialogSortByButtonText"); }
            set { SetString("modalDialogSortByButtonText", value); }
        }
        /// <summary>
        ///Modal dialogReset button label
        /// </summary>
        public string ModalDialogResetButtonLabel
        {
            get { return GetString("modalDialogResetButtonLabel"); }
            set { SetString("modalDialogResetButtonLabel", value); }
        }
        /// <summary>
        ///Modal dialog caption button descending
        /// </summary>
        public string ModalDialogCaptionButtonDesc
        {
            get { return GetString("modalDialogCaptionButtonDesc"); }
            set { SetString("modalDialogCaptionButtonDesc", value); }
        }
        /// <summary>
        ///Modal dialog caption button ascending
        /// </summary>
        public string ModalDialogCaptionButtonAsc
        {
            get { return GetString("modalDialogCaptionButtonAsc"); }
            set { SetString("modalDialogCaptionButtonAsc", value); }
        }
        /// <summary>
        ///Feature chooser text
        /// </summary>
        public string FeatureChooserText
        {
            get { return GetString("featureChooserText"); }
            set { SetString("featureChooserText", value); }
        }
        /// <summary>
        ///Unsorted Column Tooltip
        /// </summary>
        public string UnsortedColumnTooltip
        {
            get { return GetString("unsortedColumnTooltip"); }
            set { SetString("unsortedColumnTooltip", value); }
        }
        /// <summary>
        ///Modal dialog caption text
        /// </summary>
        public string ModalDialogCaptionText
        {
            get { return GetString("modalDialogCaptionText"); }
            set { SetString("modalDialogCaptionText", value); }
        }
        /// <summary>
        ///Modal dialog "Cancel" button text
        /// </summary>
        public string ModalDialogButtonCancelText
        {
            get { return GetString("modalDialogButtonCancelText"); }
            set { SetString("modalDialogButtonCancelText", value); }
        }
        /// <summary>
        ///Feature chooser sort ascending
        /// </summary>
        public string FeatureChooserSortAsc
        {
            get { return GetString("featureChooserSortAsc"); }
            set { SetString("featureChooserSortAsc", value); }
        }
        /// <summary>
        ///Feature chooser sort descending
        /// </summary>
        public string FeatureChooserSortDesc
        {
            get { return GetString("featureChooserSortDesc"); }
            set { SetString("featureChooserSortDesc", value); }
        }
    }
}