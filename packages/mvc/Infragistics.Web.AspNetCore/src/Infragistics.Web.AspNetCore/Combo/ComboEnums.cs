#region using
using System;
#endregion

namespace Infragistics.Web.Mvc
{
    #region enum ComboResponseDataType
    /// <summary>
    /// Specifies the Response Type when a URL is set as the data source.
    /// </summary>
    public enum ComboResponseDataType
    {
        /// <summary>
        /// Json response data Type
        /// </summary>
        Json,
        /// <summary>
        ///  Xml response data Type
        /// </summary>
        Xml,
        /// <summary>
        /// Html response data Type
        /// </summary>
        Html,
        /// <summary>
        /// Script response data Type
        /// </summary>
        Script,
        /// <summary>
        /// Jsonp response data Type
        /// </summary>
        Jsonp,
        /// <summary>
        /// Text response data Type
        /// </summary>
        Text
    }
    #endregion

    #region enum ComboFilteringType
    /// <summary>
    /// Specifies Type of filtering used by Combo.
    /// </summary>
    public enum ComboFilteringType
    {
        /// <summary>
        /// Local filtering provided by $.ig.DataSource
        /// </summary>
        Local,
        /// <summary>
        /// Filtering is remote: should be implemented by server
        /// </summary>
        Remote,
        /// <summary>
        /// Filtering is disabled
        /// </summary>
        None
    }
    #endregion

    #region enum ComboFilteringCondition
    /// <summary>
    /// Specifies condition which is used for filtering
    /// </summary>
    public enum ComboFilteringCondition
    {
        /// <summary>
        /// Single match in item
        /// </summary>
        Contains,
        /// <summary>
        /// Match which does not contain from item text
        /// </summary>
        DoesNotContain,
        /// <summary>
        /// Match which starts from beginning of item text
        /// </summary>
        StartsWith,
        /// <summary>
        /// Match which ends with the item text
        /// </summary>
        EndsWith,
        /// <summary>
        /// Match items that are greater than some item
        /// </summary>
        GreaterThan,
        /// <summary>
        /// Match items that are less than some item
        /// </summary>
        LessThan,
        /// <summary>
        /// Match items that are greater than or equal to some item
        /// </summary>
        GreaterThanOrEqualTo,
        /// <summary>
        /// Match items that are less than or equal to some item
        /// </summary>
        LessThanOrEqualTo,
        /// <summary>
        /// Single match in item
        /// </summary>
        Equals,
        /// <summary>
        /// Does not match item
        /// </summary>
        DoesNotEqual
    }
    #endregion

    #region enum ComboFilteringLogic
    /// <summary>
    /// Specifies filtering logic
    /// </summary>
    public enum ComboFilteringLogic
    {
        /// <summary>
        /// Combines two conditions into a narrower condition. 
        /// A data item must meet the first condition and the second condition to meet the condition's requirements.
        /// </summary>
        Or,
        /// <summary>
        /// Combines two conditions into a broader condition. 
        /// A data item can meet the first condition or the second condition to meet the condition's requirements. 
        /// </summary>
        And
    }
    #endregion

    #region enum ComboMode
    /// <summary>
    /// Specifies the functionality mode Combo.
    /// </summary>
    public enum ComboMode
    {
        /// <summary>
        /// Allows to modify value by edit field and drop-down list.
        /// </summary>
        Editable,
        /// <summary>
        /// Allows to modify value by drop-down list only
        /// </summary>
        DropDown,
        /// <summary>
        ///  Allows to open list, but does not allow any changes in field or selection in drop-down list. If selection is not set, then first item in dataSource is automatically selected.
        /// </summary>
        ReadOnlyList,
        /// <summary>
        /// Does not allow to open list or change value in field. If selection is not set, then first item in dataSource is automatically selected.
        /// </summary>
        ReadOnly
    }
    #endregion

    #region enum ComboHighlightMatchesMode
    /// <summary>
    /// Specifies the condition used for highlighting of matching parts in items of drop-down list
    /// </summary>
    public enum ComboHighlightMatchesMode
    {
        /// <summary>
        /// Multiple matches in a single item are rendered
        /// </summary>
        Multi,
        /// <summary>
        /// Match at any position in item is rendered
        /// </summary>
        Contains,
        /// <summary>
        /// Only match which starts from the beginning of text is rendered
        /// </summary>
        StartsWith,
        /// <summary>
        /// Only fully matched items are rendered
        /// </summary>
        Full,
        /// <summary>
        /// Matches are not rendered
        /// </summary>
        Null
    }
    #endregion

    #region enum ComboGroupingDirection
    /// <summary>
    /// Specifies the grouping direction
    /// </summary>
    public enum ComboGroupingDirection
    {
        /// <summary>
        /// Ascending order
        /// </summary>
        Asc,
        /// <summary>
        /// Descending order
        /// </summary>
        Desc
    }
    #endregion

    #region enum ComboDropDownOrientation
    /// <summary>
    /// Specifies the drop down list orientation
    /// </summary>
    public enum ComboDropDownOrientation
    {
        /// <summary>
        /// Calculate orientation depending on combo position
        /// </summary>
        Auto,
        /// <summary>
        /// Top orientation
        /// </summary>
        Top,
        /// <summary>
        /// Bottom orientation
        /// </summary>
        Bottom
    }
    #endregion
}