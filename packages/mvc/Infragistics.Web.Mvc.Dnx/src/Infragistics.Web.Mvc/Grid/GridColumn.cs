#region usings
using System;
using System.Collections.Generic;
using Microsoft.AspNetCore.Razor.TagHelpers;

//using System.Linq;

using Constants = Infragistics.Web.Mvc.TagHelpers.Grids.Grid.Constants.ColumnTagHelper;
#endregion usings

namespace Infragistics.Web.Mvc
{
	#region GridColumn
	/// <summary>
	/// 
	/// </summary>
#if DNX4
	[Serializable]
#endif
	public class GridColumn : ModelBase
	{
		// #region Members
		/*
		private string _name;
		private string _key;
		private string _dataType;
		private string _width;
		 */
		bool _nullable = false;
		// #endregion

		#region Constructors
		/// <summary>
		/// default constructor
		/// </summary>
		public GridColumn()
		{

		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="headerText"> column header text</param>
		/// <param name="key"> column key </param>
		/// <param name="dataType">Type of the column </param>
		/// <param name="width"> column width</param>
		public GridColumn(string headerText, string key, string dataType, string width)
		{
			this.HeaderText = headerText;
			this.Key = key;
			this.DataType = dataType;
			this.Width = width;
		}

		/// <summary>
		/// GridColumn constructor
		/// </summary>
		/// <param name="headerText"> column name</param>
		/// <param name="key"> column key </param>
		/// <param name="dataType">Type of the column </param>
		/// <param name="width"> column width</param>
		/// <param name="formatter"> formatter </param>
		public GridColumn(string headerText, string key, string dataType, string width, string formatter)
		{
			this.HeaderText = headerText;
			this.Key = key;
			this.DataType = dataType;
			this.Width = width;
			this.FormatterFunction = formatter;
		}
		#endregion // Constructors

		//#region Methods (Chaining)

		/*
		public GridColumn Key(string key)
		{
			this.Key = key;
			return this;
		}
		 */

		/*
		public GridColumn DataType(string dataType)
		{
			this.DataType = dataType;
			return this;
		}
		 */
		// #endregion

		#region Properties
		/// <summary>
		/// Returns whether column is unbound or not
		/// </summary>
		virtual public bool IsUnbound
		{
			get
			{
				return false;
			}
		}

		/// <summary>
		/// header text for the column
		/// </summary>
		public string HeaderText
		{
			get { return GetString("headerText"); }
			set { SetString("headerText", value); }
		}
		/// <summary>
		/// regional setting of the column
		/// </summary>
		public string Regional
		{
			get { return GetString("regional"); }
			set { SetString("regional", value); }
		}
		/// <summary>
		/// group of multicolumn headers
		/// </summary>
		[HtmlAttributeNotBound]
		public List<GridColumn> Group
		{
			get { return GetIEnumerable<List<GridColumn>>("group"); }
			set { SetIEnumerable("group", value); }
		}

		/// <summary>
		/// data key for the column 
		/// </summary>
		public string Key
		{
			get { return GetString("key"); }
			set { SetString("key", value); }
		}

		/// <summary>
		/// data Type (number, string, date, bool)
		/// </summary>
		[HtmlAttributeName(Constants.DataTypeAttributeName)]
		public string DataType
		{
			get { return GetString("dataType"); }
			set { SetString("dataType", value); }
		}

		/// <summary>
		/// column width in percentage, pixel or number 
		/// </summary>
		public string Width
		{
			get { return GetString("width"); }
			set { SetString("width", value); }
		}

		/// <summary>
		/// formatter function name to call on the client (JavaScript)
		/// </summary>
		public string FormatterFunction
		{
			get { return GetJSLiteral("formatter"); }
			set { SetJSLiteral("formatter", value); }
		}

		/// <summary>
		/// Initial visibility of the column. 
		/// A column can be hidden without the Hiding feature being enabled but there will be no UI for unhiding it. 
		/// Columns can be defined as hidden in the options of the Hiding feature as well and those definitions take precedence.
		/// </summary>
		public bool? Hidden
		{
			get { return GetBool("hidden"); }
			set { SetBool("hidden", value); }
		}

		/// <summary>
		///Reference to a client-side function (string) that can be used for complex data extraction from the data records, whose return value will be used for all data operations associated with this column.
		/// </summary>
		public string Mapper
		{
			get { return GetString("mapper"); }
			set { SetString("mapper", value); }
		}

		/// <summary>
		/// format for cells
		/// <ul>
		/// <li>
		/// If DataType is "date", then supported formats are following:<br></br>
		/// "date", "dateLong", "dateTime", "time", "timeLong", "MM/dd/yyyy", "MMM-d, yy, h:mm:ss tt", "dddd d MMM", etc.
		/// </li>
		/// <li>
		/// If DataType is "number" or not set, then supported numeric formats are following:<br></br>
		/// "number", "currency", "percent", "int", "double", "0.00", "#.0####", "0", "#.#######", etc.
		/// The value of "double" will be similar to "number", but with unlimited maximum number of decimal places
		/// </li>
		/// <li>
		/// If DataType is "string" or not set, then format is rendered as it is with replacement of possible "{0}" flag by value in cell<br></br>
		/// Example, if format is set to "Name: {0}" and value in cell is "Bob", then value will appear as "Name: Bob"
		/// </li>
		/// <li>
		/// If DataType is "bool", then supported format is "checkbox" which will override the RenderCheckboxes property of grid.
		/// </li>
		/// </ul>
		/// </summary>
		public string Format
		{
			get { return GetString("format"); }
			set { SetString("format", value); }
		}

		/// <summary>
		/// Determines the way in which Dates will be displayed in the Grid for this column. 
		/// </summary>
		public DateDisplayType? DateDisplayType
		{
			get { return GetStringEnum<DateDisplayType>("dateDisplayType"); }
			set { SetStringEnum<DateDisplayType>("dateDisplayType", value); }
		}

		/// <summary>
		/// Sets a template for an individual column. the contents of the template should be the HTML markup that goes inside the table cell,
		/// without any <td> and </td> tags included in front and at the end. The syntax of the template,
		/// when referencing data keys and using conditional expressions is the same as the one for rowTemplate
		/// </summary>
		public string Template
		{
			get { return GetString("template"); }
			set { SetString("template", value); }
		}

		/// <summary>
		/// Sets a space-separated list of CSS classes to be applied on the header cell of this column
		/// </summary>
		public string HeaderCssClass
		{
			get { return GetString("headerCssClass"); }
			set { SetString("headerCssClass", value); }
		}

		/// <summary>
		/// Sets a space-separated list of CSS classes to be applied on the data cells of this column.
		/// </summary>
		public string ColumnCssClass
		{
			get { return GetString("columnCssClass"); }
			set { SetString("columnCssClass", value); }
		}

		/// <summary>
		/// Specifies the rowSpan of the cell in a multi-row-layout configuration.
		/// rowSpan 0 is not supported and will be changed to 1 by the grid.
		/// </summary>
		public int? RowSpan
		{
			get { return GetInt("rowSpan"); }
			set { SetInt("rowSpan", value); }
		}

		/// <summary>
		/// Specifies the colSpan of the cell in a multi-row-layout configuration.
		/// colSpan 0 is not supported and will be changed to 1 by the grid.
		/// </summary>
		public int? ColSpan
		{
			get { return GetInt("colSpan"); }
			set { SetInt("colSpan", value); }
		}

		/// <summary>
		/// Specifies the row index of the cell in a multi-row-layout configuration.
		/// All columns must have this property set for the multi-row-layout mode to be enabled.
		/// </summary>
		public int? RowIndex
		{
			get { return GetInt("rowIndex"); }
			set { SetInt("rowIndex", value); }
		}

		/// <summary>
		/// Specifies the column index of the cell in a multi-row-layout configuration.
		/// All columns must have this property set for the multi-row-layout mode to be enabled.
		/// </summary>
		public int? ColumnIndex
		{
			get { return GetInt("columnIndex"); }
			set { SetInt("columnIndex", value); }
		}

		/// <summary>
		/// Specifies the navigation index of the cell for the TAB sequence in a MRL grid. Has no effect otherwise.
		/// </summary>
		public int? NavigationIndex
		{
			get { return GetInt("navigationIndex"); }
			set { SetInt("navigationIndex", value); }
		}

		internal bool Nullable
		{
			get { return this._nullable; }
			set { this._nullable = value; }
		}
		#endregion // Properties

		/*
		public string Name()
		{
			return this._name;
		}

		public string Width()
		{
			return this._width;
		}

		public string Key()
		{
			return this._key;
		}

		public string DataType()
		{
			return this._dataType;
		}
		*/
		// #region Properties

		/*
		#region Name
		/// <summary>
		/// Name of the column
		/// </summary>
		public string Name
		{
			get
			{
				return this._name;
			}
			set
			{
				this._name = value;
			}
		}
		#endregion

		#region Key
		/// <summary>
		/// KeyField of the column
		/// </summary>
		public string Key
		{
			get
			{
				return this._key;
			}
			set
			{
				this._key = value;
			}
		}
		#endregion

		#region DataType
		/// <summary>
		/// Type of the column: string, number, date, bool 
		/// </summary>
		public string DataType
		{
			get
			{
				return this._dataType;
			}
			set
			{
				this._dataType = value;
			}
		}
		#endregion

		#region Width
		/// <summary>
		/// width - in pixels or just a number
		/// </summary>
		public string Width
		{
			get
			{
				return this._width;
			}
			set
			{
				this._width = value;
			}
		}
		#endregion
		*/
		// #endregion

		/// <summary>
		/// Group options.
		/// </summary>
		[HtmlAttributeNotBound]
		public GroupOptionsModel GroupOptions
		{
			get { return GetModel<GroupOptionsModel>("groupOptions"); }
			set { SetModel<GroupOptionsModel>("groupOptions", value); }
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="obj"></param>
		/// <returns></returns>
		public override bool Equals(object obj)
		{
			GridColumn c = obj as GridColumn;
			if (c == null)
			{
				return false;
			}
			return c.Key == this.Key;
		}
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public override int GetHashCode()
		{
			return base.GetHashCode();
		}
	}
	#endregion // GridColumn
}