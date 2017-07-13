#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class UnboundColumnWrapper<T> : GridColumnWrapper<T> where T : class
	{
		#region Members
        private UnboundColumn c;
        #endregion Members

		/// <summary>
		/// Unbound Column Wrapper 
		/// </summary>
		/// <param name="key"></param>
		/// <param name="dataType"></param>
		public UnboundColumnWrapper(string key, Type dataType)
        {
			this.c = new UnboundColumn();
			this.c.Key = key;
			this.c.DataType = DataUtils.GetColumnType(dataType);
			base.SetUnboundColumn(this.c);
        }
        /// <summary>
        /// constructor accepting a data key. Used when the column has multi columns. 
        /// </summary>
        /// <param name="key"></param>
		public UnboundColumnWrapper(string key)
        {
			this.c = new UnboundColumn();
            this.c.Key = key;
            base.SetUnboundColumn(this.c);
        }
		/// <summary>
		/// Formula function in the unbound column definition, which will calculate the value based on other cell values in the same row or any generic formula
		/// </summary>
		/// <param name="formula"></param>
		/// <returns></returns>
		public UnboundColumnWrapper<T> Formula(string formula)
		{
			c.Formula = formula;
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.HeaderText"/>
		/// </summary>
		/// <param name="headerText"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> HeaderText(string headerText)
        {
			base.HeaderText(headerText);
            return this;
        }
		
		/// <summary>
		/// <see cref="GridColumn.DataType"/>
		/// </summary>
		/// <param name="dataType"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> DataType(string dataType)
		{
			base.DataType(dataType);
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> Width(string width)
		{
			base.Width(width);
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.FormatterFunction"/>
		/// </summary>
		/// <param name="formatterFunc"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> FormatterFunction(string formatterFunc)
		{
			base.FormatterFunction(formatterFunc);
			return this;
		}
		/// <summary>
		/// <see cref="GridColumn.Hidden"/>
		/// </summary>
		/// <param name="hidden"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> Hidden(bool? hidden)
		{
			base.Hidden(hidden);
			return this;
		}

		/// <summary>
		/// <see cref="GridColumn.Format"/>
		/// </summary>
		/// <param name="format"></param>
		/// <returns>this</returns>
		public new UnboundColumnWrapper<T> Format(string format)
		{
			base.Format(format);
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
		public new UnboundColumnWrapper<T> Template(string template)
		{
			base.Template(template);
			return this;
		}
		/// <summary>
		/// Sets a group for the multicolumn header column (in this way the column becomes automatically multicolumn header column)
		/// </summary>
		/// <param name="builder"></param>
		/// <returns></returns>
		public new UnboundColumnWrapper<T> Group(Action<GridColumnBuilder<T>> builder)
		{
			base.Group(builder);
			return this;
		}
		/// <summary>
		/// Sets an array of values which could be set for unbound columns at init time
		/// </summary>
		/// <param name="list"></param>
		/// <returns></returns>
		public UnboundColumnWrapper<T> UnboundValues(List<object> list)
		{
			this.c.UnboundValues = list;
			return this;
		}
		/// <summary>
		/// Gets or sets update mode of the unbound column(this option is applied ONLY when option formula is set). Auto update unbound column value whenever the record/cell is updated
		/// </summary>
		/// <param name="updateMode">The update mode.</param>
		/// <returns></returns>
		public UnboundColumnWrapper<T> UpdateMode(UnboundValuesUpdateMode updateMode)
		{
			this.c.UpdateMode = updateMode;
			return this;
		}
		/// <summary>
		/// Returns reference to the grid unbound column
		/// </summary>
		public new UnboundColumn Column
		{
			get
			{
				return this.c;
			}
		}
	}
}