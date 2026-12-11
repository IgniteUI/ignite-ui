using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc.Grid.ColumnMoving
{
    public class ColumnMovingLocale : ModelBase
    {
        /// <summary>
        ///Moving dialog caption button descending
        /// </summary>
        public string MovingDialogCaptionButtonDesc
        {
            get { return GetString("movingDialogCaptionButtonDesc"); }
            set { SetString("movingDialogCaptionButtonDesc", value); }
        }
        /// <summary>
        ///Moving dialog caption button asescending
        /// </summary>
        public string MovingDialogCaptionButtonAsc
        {
            get { return GetString("movingDialogCaptionButtonAsc"); }
            set { SetString("movingDialogCaptionButtonAsc", value); }
        }
        /// <summary>
        ///Moving dialog caption text
        /// </summary>
        public string MovingDialogCaptionText
        {
            get { return GetString("movingDialogCaptionText"); }
            set { SetString("movingDialogCaptionText", value); }
        }
        /// <summary>
        ///Moving dialog display text
        /// </summary>
        public string MovingDialogDisplayText
        {
            get { return GetString("movingDialogDisplayText"); }
            set { SetString("movingDialogDisplayText", value); }
        }
        /// <summary>
        ///Moving dialog drop down tooltip text
        /// </summary>
        public string MovingDialogDropTooltipText
        {
            get { return GetString("movingDialogDropTooltipText"); }
            set { SetString("movingDialogDropTooltipText", value); }
        }
        /// <summary>
        ///Drop down move left text
        /// </summary>
        public string DropDownMoveLeftText
        {
            get { return GetString("dropDownMoveLeftText"); }
            set { SetString("dropDownMoveLeftText", value); }
        }
        /// <summary>
        ///Drop down move right text
        /// </summary>
        public string DropDownMoveRightText
        {
            get { return GetString("dropDownMoveRightText"); }
            set { SetString("dropDownMoveRightText", value); }
        }
        /// <summary>
        ///Drop down move first text
        /// </summary>
        public string DropDownMoveFirstText
        {
            get { return GetString("dropDownMoveFirstText"); }
            set { SetString("dropDownMoveFirstText", value); }
        }
        /// <summary>
        ///Drop down move last text
        /// </summary>
        public string DropDownMoveLastText
        {
            get { return GetString("dropDownMoveLastText"); }
            set { SetString("dropDownMoveLastText", value); }
        }
        /// <summary>
        ///Moving tolltip
        /// </summary>
        public string MovingToolTipMove
        {
            get { return GetString("movingToolTipMove"); }
            set { SetString("movingToolTipMove", value); }
        }
        /// <summary>
        ///Moving tolltip
        /// </summary>
        public string FeatureChooserSubmenuText
        {
            get { return GetString("featureChooserSubmenuText"); }
            set { SetString("featureChooserSubmenuText", value); }
        }
    }
}