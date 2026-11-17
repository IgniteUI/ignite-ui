using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.GroupBy
{
    public class GroupByLocale : ModelBase
    {
        /// <summary>
        ///Expand tooltip
        /// </summary>
        public string ExpandTooltip
        {
            get { return GetString("expandTooltip"); }
            set { SetString("expandTooltip", value); }
        }
        /// <summary>
        ///Collapse tooltip
        /// </summary>
        public string CollapseTooltip
        {
            get { return GetString("collapseTooltip"); }
            set { SetString("collapseTooltip", value); }
        }
        /// <summary>
        ///Remove button tooltip
        /// </summary>
        public string RemoveButtonTooltip
        {
            get { return GetString("removeButtonTooltip"); }
            set { SetString("removeButtonTooltip", value); }
        }
        /// <summary>
        ///Modal dialog GroupBy button text
        /// </summary>
        public string ModalDialogGroupByButtonText
        {
            get { return GetString("modalDialogGroupByButtonText"); }
            set { SetString("modalDialogGroupByButtonText", value); }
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
        ///Modal dialog caption button ungroup
        /// </summary>
        public string ModalDialogCaptionButtonUngroup
        {
            get { return GetString("modalDialogCaptionButtonUngroup"); }
            set { SetString("modalDialogCaptionButtonUngroup", value); }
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
        ///Modal dialog frop down label
        /// </summary>
        public string ModalDialogDropDownLabel
        {
            get { return GetString("modalDialogDropDownLabel"); }
            set { SetString("modalDialogDropDownLabel", value); }
        }
        /// <summary>
        ///Modal dialog root level hierarchical grid
        /// </summary>
        public string ModalDialogRootLevelHierarchicalGrid
        {
            get { return GetString("modalDialogDropDownLabel"); }
            set { SetString("modalDialogDropDownLabel", value); }
        }
        /// <summary>
        ///Modal dialog drop down buton caption
        /// </summary>
        public string ModalDialogDropDownButtonCaption
        {
            get { return GetString("modalDialogDropDownButtonCaption"); }
            set { SetString("modalDialogDropDownButtonCaption", value); }
        }
        /// <summary>
        ///Modal dialog clear all button label
        /// </summary>
        public string ModalDialogClearAllButtonLabel
        {
            get { return GetString("modalDialogClearAllButtonLabel"); }
            set { SetString("modalDialogClearAllButtonLabel", value); }
        }
        /// <summary>
        ///Empty GroupBy area content select columns caption
        /// </summary>
        public string EmptyGroupByAreaContentSelectColumnsCaption
        {
            get { return GetString("emptyGroupByAreaContentSelectColumnsCaption"); }
            set { SetString("emptyGroupByAreaContentSelectColumnsCaption", value); }
        }
        /// <summary>
        ///Modal dialog button "Apply" text
        /// </summary>
        public string ModalDialogButtonApplyText
        {
            get { return GetString("modalDialogButtonApplyText"); }
            set { SetString("modalDialogButtonApplyText", value); }
        }
        /// <summary>
        ///Modal dialog button "Cancel" text
        /// </summary>
        public string ModalDialogButtonCancelText
        {
            get { return GetString("modalDialogButtonCancelText"); }
            set { SetString("modalDialogButtonCancelText", value); }
        }
    }
}