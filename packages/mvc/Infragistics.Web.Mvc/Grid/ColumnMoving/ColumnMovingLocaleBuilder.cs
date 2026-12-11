using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.ColumnMoving
{
    #region SummariesLocaleBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the Locale collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class ColumnMovingLocaleBuilder<T>
    {
        #region Members
        /// <summary>
        /// list of paging locale settings
        /// </summary>
        private ColumnMovingLocale locale = new ColumnMovingLocale();
        #endregion
        #region Locale
        /// <summary>
        /// list of ColumnFilterSetting objects 
        /// </summary>
        public ColumnMovingLocale Locale
        {
            get
            {
                return this.locale;
            }
        }
        #endregion
        #region Chained Methods
        /// <summary>
        /// see ColumnMovingLocale.movingDialogCaptionButtonDesc
        /// </summary>
        /// <param name="movingDialogCaptionButtonDesc"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingDialogCaptionButtonDesc(string movingDialogCaptionButtonDesc)
        {
            this.locale.MovingDialogCaptionButtonDesc = movingDialogCaptionButtonDesc;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.movingDialogCaptionButtonAsc
        /// </summary>
        /// <param name="movingDialogCaptionButtonAsc"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingDialogCaptionButtonAsc(string movingDialogCaptionButtonAsc)
        {
            this.locale.MovingDialogCaptionButtonAsc = movingDialogCaptionButtonAsc;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.movingDialogCaptionText
        /// </summary>
        /// <param name="movingDialogCaptionText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingDialogCaptionText(string movingDialogCaptionText)
        {
            this.locale.MovingDialogCaptionText = movingDialogCaptionText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.movingDialogDisplayText
        /// </summary>
        /// <param name="movingDialogDisplayText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingDialogDisplayText(string movingDialogDisplayText)
        {
            this.locale.MovingDialogDisplayText = movingDialogDisplayText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.movingDialogDropTooltipText
        /// </summary>
        /// <param name="movingDialogDropTooltipText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingDialogDropTooltipText(string movingDialogDropTooltipText)
        {
            this.locale.MovingDialogDropTooltipText = movingDialogDropTooltipText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.dropDownMoveLeftText
        /// </summary>
        /// <param name="dropDownMoveLeftText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> DropDownMoveLeftText(string dropDownMoveLeftText)
        {
            this.locale.DropDownMoveLeftText = dropDownMoveLeftText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.dropDownMoveRightText
        /// </summary>
        /// <param name="dropDownMoveRightText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> DropDownMoveRightText(string dropDownMoveRightText)
        {
            this.locale.DropDownMoveRightText = dropDownMoveRightText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.dropDownMoveFirstText
        /// </summary>
        /// <param name="dropDownMoveFirstText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> DropDownMoveFirstText(string dropDownMoveFirstText)
        {
            this.locale.DropDownMoveFirstText = dropDownMoveFirstText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.dropDownMoveLastText
        /// </summary>
        /// <param name="dropDownMoveLastText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> DropDownMoveLastText(string dropDownMoveLastText)
        {
            this.locale.DropDownMoveLastText = dropDownMoveLastText;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.movingToolTipMove
        /// </summary>
        /// <param name="movingToolTipMove"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> MovingToolTipMove(string movingToolTipMove)
        {
            this.locale.MovingToolTipMove = movingToolTipMove;
            return this;
        }
        /// <summary>
        /// see ColumnMovingLocale.featureChooserSubmenuText
        /// </summary>
        /// <param name="featureChooserSubmenuText"></param>
        /// <returns></returns>
        public ColumnMovingLocaleBuilder<T> FeatureChooserSubmenuText(string featureChooserSubmenuText)
        {
            this.locale.FeatureChooserSubmenuText = featureChooserSubmenuText;
            return this;
        }
        #endregion
    }
    #endregion
}