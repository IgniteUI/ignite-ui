using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.GroupBy
{
    #region SummariesLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class GroupByLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of paging locale settings
        /// </summary>
        private GroupByLocale locale = new GroupByLocale();
        #endregion
        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public GroupByLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see GroupByLocale.expandTooltip
        /// </summary>
        /// <param name="expandTooltip"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ExpandTooltip(string expandTooltip)
        {
            this.locale.ExpandTooltip = expandTooltip;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.collapseTooltip
        /// </summary>
        /// <param name="collapseTooltip"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> CollapseTooltip(string collapseTooltip)
        {
            this.locale.CollapseTooltip = collapseTooltip;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.removeButtonTooltip
        /// </summary>
        /// <param name="removeButtonTooltip"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> RemoveButtonTooltip(string removeButtonTooltip)
        {
            this.locale.RemoveButtonTooltip = removeButtonTooltip;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogGroupByButtonText
        /// </summary>
        /// <param name="modalDialogGroupByButtonText"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogGroupByButtonText(string modalDialogGroupByButtonText)
        {
            this.locale.ModalDialogGroupByButtonText = modalDialogGroupByButtonText;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogCaptionButtonDesc
        /// </summary>
        /// <param name="modalDialogCaptionButtonDesc"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogCaptionButtonDesc(string modalDialogCaptionButtonDesc)
        {
            this.locale.ModalDialogCaptionButtonDesc = modalDialogCaptionButtonDesc;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogCaptionButtonAsc
        /// </summary>
        /// <param name="modalDialogCaptionButtonAsc"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogCaptionButtonAsc(string modalDialogCaptionButtonAsc)
        {
            this.locale.ModalDialogCaptionButtonAsc = modalDialogCaptionButtonAsc;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogCaptionButtonUngroup
        /// </summary>
        /// <param name="modalDialogCaptionButtonUngroup"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogCaptionButtonUngroup(string modalDialogCaptionButtonUngroup)
        {
            this.locale.ModalDialogCaptionButtonUngroup = modalDialogCaptionButtonUngroup;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogCaptionText
        /// </summary>
        /// <param name="modalDialogCaptionText"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogCaptionText(string modalDialogCaptionText)
        {
            this.locale.ModalDialogCaptionText = modalDialogCaptionText;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogDropDownLabel
        /// </summary>
        /// <param name="modalDialogDropDownLabel"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogDropDownLabel(string modalDialogDropDownLabel)
        {
            this.locale.ModalDialogDropDownLabel = modalDialogDropDownLabel;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogRootLevelHierarchicalGrid
        /// </summary>
        /// <param name="modalDialogRootLevelHierarchicalGrid"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogRootLevelHierarchicalGrid(string modalDialogRootLevelHierarchicalGrid)
        {
            this.locale.ModalDialogRootLevelHierarchicalGrid = modalDialogRootLevelHierarchicalGrid;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogDropDownButtonCaption
        /// </summary>
        /// <param name="modalDialogDropDownButtonCaption"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogDropDownButtonCaption(string modalDialogDropDownButtonCaption)
        {
            this.locale.ModalDialogDropDownButtonCaption = modalDialogDropDownButtonCaption;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogClearAllButtonLabel
        /// </summary>
        /// <param name="modalDialogClearAllButtonLabel"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogClearAllButtonLabel(string modalDialogClearAllButtonLabel)
        {
            this.locale.ModalDialogClearAllButtonLabel = modalDialogClearAllButtonLabel;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.emptyGroupByAreaContentSelectColumnsCaption
        /// </summary>
        /// <param name="emptyGroupByAreaContentSelectColumnsCaption"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> EmptyGroupByAreaContentSelectColumnsCaption(string emptyGroupByAreaContentSelectColumnsCaption)
        {
            this.locale.EmptyGroupByAreaContentSelectColumnsCaption = emptyGroupByAreaContentSelectColumnsCaption;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogButtonApplyText
        /// </summary>
        /// <param name="modalDialogButtonApplyText"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogButtonApplyText(string modalDialogButtonApplyText)
        {
            this.locale.ModalDialogButtonApplyText = modalDialogButtonApplyText;
            return this;
        }
        /// <summary>
        /// see GroupByLocale.modalDialogButtonCancelText
        /// </summary>
        /// <param name="modalDialogButtonCancelText"></param>
        /// <returns></returns>
        public GroupByLocaleBuilder<T> ModalDialogButtonCancelText(string modalDialogButtonCancelText)
        {
            this.locale.ModalDialogButtonCancelText = modalDialogButtonCancelText;
            return this;
        }
        #endregion
    }
    #endregion
}