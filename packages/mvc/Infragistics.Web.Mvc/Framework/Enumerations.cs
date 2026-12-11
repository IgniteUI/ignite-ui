#region usings
using System;
#endregion //usings

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{

	#region ClientDataSourceType
	/// <summary>
	/// type of the data source 
	/// </summary>
	public enum ClientDataSourceType
	{
		/// <summary>
		/// data comes from a function return value
		/// </summary>
		Function = 0,
		/// <summary>
		/// data is coming from arrays
		/// </summary>
		Array = 1,
		/// <summary>
		/// data is coming from a HTML table expsoed as a string 
		/// </summary>
		HtmlTableString = 2,
		/// <summary>
		/// data is coming from a table which is rendered on the page, and the ID is specified as an identifier of this table
		/// </summary>
		HtmlTableId = 3,
		/// <summary>
		///  reference to the DOM element of the TABLE
		/// </summary>
		HtmlTableDOM = 4,
		/// <summary>
		///  data is in a JSON format
		/// </summary>
		JSON = 5,
		/// <summary>
		/// data is in XML format
		/// </summary>
		XML = 6,
		/// <summary>
		///  type is not set / unknown
		/// </summary>
		NotSet = 7,
		/// <summary>
		///  reference to the DOM element of the UL/OL
		/// </summary>
		HtmlListDom = 8
	}
	#endregion //ClientDataSourceType	
	#region UnboundValuesUpdateMode
	/// <summary>
	/// Specify updating behavior of the unbound column value when formula is set. When mode is auto or is not set - update unbound column value when the record is updated and option formula is set
	/// </summary>
	public enum UnboundValuesUpdateMode
	{
		/// <summary>
		/// update unbound column value when the record is updated - it is called formula
		/// </summary>
		Auto,
		/// <summary>
		/// formula is not executed on updating
		/// </summary>
		Manual
	}
	#endregion //UnboundValuesUpdateMode

	#region SortMode
	/// <summary>
	/// sorting mode
	/// </summary>
	public enum SortMode
	{
		/// <summary>
		/// no sorting 
		/// </summary>
		None = 0,
		/// <summary>
		/// ascending sorting
		/// </summary>
		Ascending = 1,
		/// <summary>
		/// descending sorting
		/// </summary>
		Descending = 2
	}
	#endregion //SortMode

	#region Operation Type
	/// <summary>
	/// 
	/// </summary>
	public enum OpType
	{
		/// <summary>
		/// operations take place locally
		/// </summary>
		Local = 1,
		/// <summary>
		/// remote requests are made to fetch data
		/// </summary>
		Remote = 0
	}
	#endregion // Operation Type 

	#region ValidatorErrorLabelTextAlignment
	/// <summary>
	/// Specifies the alignment of the error label relative to the editor.
	/// </summary>
	public enum ValidatorErrorLabelTextAlignment
	{
		/// <summary>
		/// The text is aligned to left.
		/// </summary>
		Left,

		/// <summary>
		/// The text is aligned to right.
		/// </summary>
		Right,

		/// <summary>
		/// The text is aligned to bottom.
		/// </summary>		
		Bottom
	}
	#endregion

	#region TextMode
	/// <summary>
	/// Specifies the text mode of the TextEditor widget.
	/// </summary>
	public enum TextEditorTextMode
	{
		/// <summary>
		/// The INPUT with the type equal to text is used as edit field.
		/// </summary>
		Text,

		/// <summary>
		/// The TEXTAREA is used as edit field.
		/// </summary>
		Multiline,

		/// <summary>
		/// The INPUT with the type equal to password is used as edit field.
		/// </summary>
		Password
		#if MOBILE
		,
		/// <summary>
		/// The INPUT with the type equal to search is used as edit field.
		/// </summary>
		Search
		#endif
	}
	#endregion
    #region LoadTrigger
    /// <summary>
    /// The method used to load data on demand
    /// </summary>
    public enum LoadTrigger
    {
        /// <summary>
        /// The loading of the chunks is activated automatically when the user reaches the bottom of the scrollbar.
        /// </summary>
        Auto,
        /// <summary>
        /// The loading of the chunks is activated when the user presses a button.
        /// </summary>
        Button
    }
    #endregion LoadTrigger
}