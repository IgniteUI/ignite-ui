#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region GridColumnWrapper
	/// <summary>
	/// wrapper around the GridColumn class. Allows for the same methods to be defined as the property names
	/// </summary>
	[Serializable]
	public class GridColumnWrapper<T> where T : class
	{
		#region Members
		private GridColumn c;
		#endregion Members

		#region Chained Methods
		/// <summary>
		/// constructor accepting a data key and a type 
		/// </summary>
		/// <param name="key"></param>
		/// <param name="dataType"></param>
		public GridColumnWrapper(string key, Type dataType)
		{
			c = new GridColumn();
			c.Key = key;
			c.DataType = DataUtils.GetColumnType(dataType);
		}
		/// <summary>
		/// constructor accepting a data key. Used when the column has multi columns. 
		/// Key is not required. If not specified the grid framework will auto generate id for the multi column header
		/// isUnboundColumn is not required. If it is set then initialize UnboundColumn
		/// </summary>
		/// <param name="key"></param>
		/// <param name="isUnboundColumn"></param>
		public GridColumnWrapper(string key = null, bool isUnboundColumn = false)
		{
			if (isUnboundColumn)
			{
				this.c = new UnboundColumn();
			}
			else
			{
				this.c = new GridColumn();
			}

			if (!string.IsNullOrEmpty(key))
			{
				c.Key = key;
			}
		}
		/// <summary>
		/// Sets the instance of unbound column to the column
		/// </summary>
		/// <param name="uc"></param>
		protected void SetUnboundColumn(UnboundColumn uc)
		{
			this.c = uc;
		}
		/// <summary>
		/// <see cref="GridColumn.HeaderText"/>
		/// </summary>
		/// <param name="headerText"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> HeaderText(string headerText)
		{
			c.HeaderText = headerText;
			return this;
		}
        /// <summary>
        /// <see cref="GridColumn.Regional"/>
        /// </summary>
        /// <param name="regional"></param>
        /// <returns></returns>
        public GridColumnWrapper<T> Regional(string regional)
        {
            c.Regional = regional;
            return this;
        }

		/// <summary>
		/// <see cref="GridColumn.DataType"/>
		/// </summary>
		/// <param name="dataType"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> DataType(string dataType)
		{
			c.DataType = dataType;
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> Width(string width)
		{
			c.Width = width;
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.FormatterFunction"/>
		/// </summary>
		/// <param name="formatterFunc"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> FormatterFunction(string formatterFunc)
		{
			c.FormatterFunction = formatterFunc;
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.Hidden"/>
		/// </summary>
		/// <param name="hidden"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> Hidden(bool? hidden)
		{
			c.Hidden = hidden;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.Format"/>
		/// </summary>
		/// <param name="format"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> Format(string format)
		{
			c.Format = format;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.DateDisplayType"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> DateDisplayType(DateDisplayType type)
		{
			c.DateDisplayType = type;
			return this;
		}

		/// <summary>
		/// Reference to a client-side function (string) that can be used for complex data extraction from the data records, whose return value will be used for all data operations associated with this column.
		/// <see cref="GridColumn.Mapper"/>
		/// </summary>
		/// <param name="mapper"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> Mapper(string mapper)
		{
			c.Mapper = mapper;
			return this;
		}

		/// <summary>
		/// Sets a template for an individual column. the contents of the template should be the HTML markup that goes inside the table cell,
		/// without any <td> and </td> tags included in front and at the end. The syntax of the template,
		/// when referencing data keys and using conditional expressions is the same as the one for rowTemplate
		/// </summary>
		/// <see cref="GridColumn.Template"/>
		/// <param name="template"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> Template(string template)
		{
			c.Template = template;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.HeaderCssClass"/>
		/// </summary>
		/// <param name="headerCssClass"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> HeaderCssClass(string headerCssClass)
		{
			c.HeaderCssClass = headerCssClass;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.ColumnCssClass"/>
		/// </summary>
		/// <param name="columnCssClass"></param>
		/// <returns>this</returns>
		public GridColumnWrapper<T> ColumnCssClass(string columnCssClass)
		{
			c.ColumnCssClass = columnCssClass;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.RowIndex"/>
		/// </summary>
		/// <param name="rowIndex"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> RowIndex(int? rowIndex)
		{
			c.RowIndex = rowIndex;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.ColumnIndex"/>
		/// </summary>
		/// <param name="colIndex"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> ColumnIndex(int? colIndex)
		{
			c.ColumnIndex = colIndex;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.NavigationIndex"/>
		/// </summary>
		/// <param name="navIndex"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> NavigationIndex(int? navIndex)
		{
			c.NavigationIndex = navIndex;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.ColSpan"/>
		/// </summary>
		/// <param name="colSpan"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> ColSpan(int? colSpan)
		{
			c.ColSpan = colSpan;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.RowSpan"/>
		/// </summary>
		/// <param name="rowSpan"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> RowSpan(int? rowSpan)
		{
			c.RowSpan = rowSpan;
			return this;
		}

		/// <summary>
		/// Sets a group for the multicolumn header column (in this way the column becomes automatically multicolumn header column)
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public GridColumnWrapper<T> Group(Action<GridColumnBuilder<T>> builder)
		{
			var b = new GridColumnBuilder<T>();
			builder(b);
			c.Group = b.Columns;
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.GroupOptions"/> 
		/// </summary>   
		public GridColumnWrapper<T> GroupOptions(Action<GroupOptionsBuilder<T>> builder)
		{
			var b = new GroupOptionsBuilder<T>();
			builder(b);
			c.GroupOptions = b.GroupOptions;
			return this;
		}

		/// <summary>
		/// Returns reference to the grid column
		/// </summary>
		public GridColumn Column
		{
			get
			{
				return this.c;
			}
		}
		#endregion // Chained Methods
	}
	#endregion //GridColumnWrapper
}
