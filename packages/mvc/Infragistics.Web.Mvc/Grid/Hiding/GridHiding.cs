#region
using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Web;
using System.Text;
#endregion

namespace Infragistics.Web.Mvc
{
    #region GridHiding
    /// <summary>
    /// class defining grid hiding options
    /// </summary>
    public class GridHiding : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridHiding 
        /// </summary>
        public GridHiding()
        {
            this.ColumnSettings = new List<ColumnHidingSetting>();

            SetString("name", "Hiding");
        }
        #endregion // Constructor

        #region Name
        /// <summary>
        /// Feature name
        /// </summary>
        public override string Name
        {
            get
            {
                return GetString("name");
            }
        }
        #endregion

        #region Public Properties
        /// <summary>
        /// The width in pixels of the hidden column indicator in the header.
        /// </summary>
        public int? HiddenColumnIndicatorHeaderWidth
        {
            get { return GetInt("hiddenColumnIndicatorHeaderWidth"); }
            set { SetInt("hiddenColumnIndicatorHeaderWidth", value); }
        }

        /// <summary>
		/// Controls containment behavior. 
        /// </summary>
		public string ColumnChooserContainment
        {
			get { return GetString("columnChooserContainment"); }
			set { SetString("columnChooserContainment", value); }
        }

        /// <summary>
        /// The default column chooser width.
        /// </summary>
        public string ColumnChooserWidth
        {
            get { return GetString("columnChooserWidth"); }
            set { SetString("columnChooserWidth", value); }
        }

        /// <summary>
        /// The default column chooser height.
        /// </summary>
        public string ColumnChooserHeight
        {
            get { return GetString("columnChooserHeight"); }
            set { SetString("columnChooserHeight", value); }
        }

        /// <summary>
        /// The duration of the dropdown animation in milliseconds.
        /// </summary>
        public int? DropDownAnimationDuration
        {
            get { return GetInt("dropDownAnimationDuration"); }
            set { SetInt("dropDownAnimationDuration", value); }
        }

        /// <summary>
        /// The caption of the column chooser dialog.
        /// </summary>
        public string ColumnChooserCaptionText
        {
            get { return GetString("columnChooserCaptionText"); }
            set { SetString("columnChooserCaptionText", value); }
        }

        /// <summary>
        /// The text used in the drop down tools menu to launch the column chooser dialog.
        /// </summary>
        public string ColumnChooserDisplayText
        {
            get { return GetString("columnChooserDisplayText"); }
            set { SetString("columnChooserDisplayText", value); }
        }

        /// <summary>
        /// The text displayed in the tooltip of the hidden column indicator.
        /// </summary>
        public string HiddenColumnIndicatorTooltipText
        {
            get { return GetString("hiddenColumnIndicatorTooltipText"); }
            set { SetString("hiddenColumnIndicatorTooltipText", value); }
        }

        /// <summary>
        /// The text displayed in the dropdown for hiding/showing columns.
        /// </summary>
        public string ColumnHideText
        {
            get { return GetString("columnHideText"); }
            set { SetString("columnHideText", value); }
        }

        /// <summary>
        /// The text used in the column chooser to show column
        /// </summary>
        public string ColumnChooserShowText
        {
            get { return GetString("columnChooserShowText"); }
            set { SetString("columnChooserShowText", value); }
        }

        /// <summary>
        /// The text used in the column chooser to hide column
        /// </summary>
        public string ColumnChooserHideText
        {
            get { return GetString("columnChooserHideText"); }
            set { SetString("columnChooserHideText", value); }
        }

        /// <summary>
        /// Specifies on click show/hide directly to be shown/hidden columns. If columnChooserHideOnClick is false then Apply and Cancel Buttons are shown on the bottom of modal dialog. Columns are Shown/Hidden after the Apply button is clicked
        /// </summary>
        public bool? ColumnChooserHideOnClick
        {
            get { return GetBool("columnChooserHideOnClick"); }
            set { SetBool("columnChooserHideOnClick", value); }
        }

        /// <summary>
        /// Text label for reset button
        /// </summary>
        public string ColumnChooserResetButtonLabel
        {
            get { return GetString("columnChooserResetButtonLabel"); }
            set { SetString("columnChooserResetButtonLabel", value); }
        }

        /// <summary>
        /// Specifies text of button which apply changes in modal dialog
        /// </summary>
        public string ColumnChooserButtonApplyText
        {
            get { return GetString("columnChooserButtonApplyText"); }
            set { SetString("columnChooserButtonApplyText", value); }
        }

        /// <summary>
        /// Specifies text of button which cancel changes in modal dialog
        /// </summary>
        public string ColumnChooserButtonCancelText
        {
            get { return GetString("columnChooserButtonCancelText"); }
            set { SetString("columnChooserButtonCancelText", value); }
        }

        /// <summary>
        /// Specifies time of milliseconds for animation duration to show/hide column chooser dialog
        /// </summary>
        public int? ColumnChooserAnimationDuration
        {
            get { return GetInt("columnChooserAnimationDuration"); }
            set { SetInt("columnChooserAnimationDuration", value); }
        }

        /// <summary>
        /// list of column settings 
        /// </summary>
        public List<ColumnHidingSetting> ColumnSettings
        {
            get { return GetIEnumerable<List<ColumnHidingSetting>>("columnSettings"); }
            set { SetIEnumerable("columnSettings", value); }
        }

		/// <summary>
		/// Name of the dialog widget to be used. It should inherit from $.ui.igGridModalDialog.
		/// </summary>
		public string DialogWidget
		{
			get { return GetString("dialogWidget"); }
			set { SetString("dialogWidget", value); }
		}
		#endregion // Public Properties

		#region TransformDataSource
		/// <summary>
		/// hiding doesn't do changes on the data source 
		/// </summary>
		/// <param name="queryString"></param>
		/// <param name="grid"></param>
		/// <param name="queryable"></param>
		public override void TransformDataSource(NameValueCollection queryString, IGridModel grid, out IQueryable queryable)
        {
            // N/A
            queryable = grid.DataSource as IQueryable;
        }
        #endregion // TransformDataSource
    }
    #endregion //GridHiding
}