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
    #region GridColumnMoving
    /// <summary>
    /// class defining grid column moving options
    /// </summary>
    public class GridColumnMoving : GridInheritableFeature
    {
        #region Constructor
        /// <summary>
        /// initialization with default values for GridColumnMoving 
        /// </summary>
        public GridColumnMoving()
        {
            this.ColumnSettings = new List<ColumnMovingSetting>();

            SetString("name", "ColumnMoving");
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
		/// Specify the drag-and-drop mode for the feature
        /// </summary>
        public MovingMode? Mode
        {
            get 
            { 
                return GetString("mode") == null ?
				null : (MovingMode?)Enum.Parse(typeof(MovingMode), GetString("mode"), true); 
            }
            set 
            { 
                SetString("mode", value == null ? null : value.ToString().ToLower()); 
            }
        }

        /// <summary>
		/// Specify the way columns will be rearranged
        /// </summary>
        public MovingType? MoveType
        {
            get
            {
                return GetString("moveType") == null ?
				null : (MovingType?)Enum.Parse(typeof(MovingType), GetString("moveType"), true);
            }
            set
            {
				SetString("moveType", value == null ? null : value.ToString().ToLower()); 
            }
        }

		/// <summary>
		/// Specifies if header cells should include an additional button that 
		/// opens a moving helper dropdown
		/// </summary>
		public bool? AddMovingDropdown
		{
			get { return GetBool("addMovingDropdown"); }
			set { SetBool("addMovingDropdown", value); }
		}

        /// <summary>
		/// Specifies width of column moving dialog
        /// </summary>
		public string MovingDialogWidth
        {
			get { return GetString("movingDialogWidth"); }
			set { SetString("movingDialogWidth", value); }
        }

        /// <summary>
		/// Specifies height of column moving dialog
        /// </summary>
		public string MovingDialogHeight
        {
			get { return GetString("movingDialogHeight"); }
			set { SetString("movingDialogHeight", value); }
        }

        /// <summary>
		/// Specifies time in milliseconds for animation duration to show/hide modal dialog
        /// </summary>
		public int? MovingDialogAnimationDuration
        {
			get { return GetInt("movingDialogAnimationDuration"); }
			set { SetInt("movingDialogAnimationDuration", value); }
        }

		/// <summary>
		/// Specifies the length (in pixels) between the dragged column and 
		/// the column edges below which the move operation is accepted
		/// </summary>
		public int? MovingAcceptanceTolerance
		{
			get { return GetInt("movingAcceptanceTolerance"); }
			set { SetInt("movingAcceptanceTolerance", value); }
		}

		/// <summary>
		/// Specifies the length (in pixels) between the dragged column and the 
		/// grid edges below which horizontal scrolling occurs
		/// </summary>
		public int? MovingScrollTolerance
		{
			get { return GetInt("movingScrollTolerance"); }
			set { SetInt("movingScrollTolerance", value); }
		}

		/// <summary>
		/// Specifies a multiplier for the delay between subsequent scroll operations. 
		/// The larger this number is, the slower scrolling will appear to be.
		/// </summary>
		public double? ScrollSpeedMultiplier
		{
			get { return GetDouble("scrollSpeedMultiplier"); }
			set { SetDouble("scrollSpeedMultiplier", value); }
		}

		/// <summary>
		/// Specifies the length (in pixels) of each individual scroll operation
		/// </summary>
		public int? ScrollDelta
		{
			get { return GetInt("scrollDelta"); }
			set { SetInt("scrollDelta", value); }
		}

		/// <summary>
		/// Specifies whether the contents of the column being dragged will get hidden.
		/// The option is only relevant in immediate moving mode.
		/// </summary>
		public bool? HideHeaderContentsDuringDrag
		{
			get { return GetBool("hideHeaderContentsDuringDrag"); }
			set { SetBool("hideHeaderContentsDuringDrag", value); }
		}

		/// <summary>
		/// Specifies the opacity of the drag markup, while a column header is being dragged.
		///	The value must be between 0 and 1. When GroupBy is enabled, the corresponding option in 
		///	the GroupBy configuration will be used with priority over this one.
		/// </summary>
		public double? DragHelperOpacity
		{
			get { return GetDouble("dragHelperOpacity"); }
			set { SetDouble("dragHelperOpacity", value); }
		}

        /// <summary>
		/// Specifies caption for each move down button in the column moving dialog
        /// </summary>
		public string MovingDialogCaptionButtonDesc
        {
			get { return GetString("movingDialogCaptionButtonDesc"); }
			set { SetString("movingDialogCaptionButtonDesc", value); }
        }

		/// <summary>
		/// Specifies caption for each move up button in the column moving dialog
		/// </summary>
		public string MovingDialogCaptionButtonAsc
		{
			get { return GetString("movingDialogCaptionButtonAsc"); }
			set { SetString("movingDialogCaptionButtonAsc", value); }
		}

        /// <summary>
		/// Specifies caption text for the column moving dialog
        /// </summary>
		public string MovingDialogCaptionText
		{
			get { return GetString("movingDialogCaptionText"); }
			set { SetString("movingDialogCaptionText", value); }
		}

		/// <summary>
		/// Specifies caption text for the feature chooser entry
		/// </summary>
		public string MovingDialogDisplayText
		{
			get { return GetString("movingDialogDisplayText"); }
			set { SetString("movingDialogDisplayText", value); }
		}

        /// <summary>
        /// Specifies text for drop tooltip in column moving dialog
        /// </summary>
        public string MovingDialogDropTooltipText
        {
            get { return GetString("movingDialogDropTooltipText"); }
            set { SetString("movingDialogDropTooltipText", value); }
        }

        /// <summary>
        /// Specifies markup for drop tooltip in column moving dialog
        /// </summary>
        public string MovingDialogDropTooltipMarkup
        {
            get { return GetString("movingDialogDropTooltipMarkup"); }
            set { SetString("movingDialogDropTooltipMarkup", value); }
        }

		/// <summary>
		/// Specifies caption for the move left dropdown button
		/// </summary>
		public string DropDownMoveLeftText
		{
			get { return GetString("dropDownMoveLeftText"); }
			set { SetString("dropDownMoveLeftText", value); }
		}

		/// <summary>
		/// Specifies caption for the move right dropdown button
		/// </summary>
		public string DropDownMoveRightText
		{
			get { return GetString("dropDownMoveRightText"); }
			set { SetString("dropDownMoveRightText", value); }
		}

		/// <summary>
		/// Specifies caption for the move first dropdown button
		/// </summary>
		public string DropDownMoveFirstText
		{
			get { return GetString("dropDownMoveFirstText"); }
			set { SetString("dropDownMoveFirstText", value); }
		}

		/// <summary>
		/// Specifies caption for the move last dropdown button
		/// </summary>
		public string DropDownMoveLastText
		{
			get { return GetString("dropDownMoveLastText"); }
			set { SetString("dropDownMoveLastText", value); }
		}
        /// <summary>
        /// Specifies caption text for the feature chooser submenu button
        /// </summary>
        public string FeatureChooserSubmenuText
		{
            get { return GetString("featureChooserSubmenuText"); }
            set { SetString("featureChooserSubmenuText", value); }
		}
        /// <summary>
        /// list of column settings 
        /// </summary>
        public List<ColumnMovingSetting> ColumnSettings
        {
			get { return GetIEnumerable<List<ColumnMovingSetting>>("columnSettings"); }
			set { SetIEnumerable("columnSettings", value); }
        }

        /// <summary>
        /// Controls containment behavior of column moving dialog.
        /// </summary>
        public string ColumnMovingDialogContainment
        {
            get { return GetString("columnMovingDialogContainment"); }
            set { SetString("columnMovingDialogContainment", value); }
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
		/// tooltips don't do changes on the data source 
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
    #endregion //GridColumnMoving
}
