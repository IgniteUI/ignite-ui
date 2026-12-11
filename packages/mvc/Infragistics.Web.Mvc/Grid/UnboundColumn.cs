#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Web;
#endregion usings

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// 
	/// </summary>
	public class UnboundColumn : GridColumn
	{
		#region Constructors
        /// <summary>
        /// default constructor
        /// </summary>
        public UnboundColumn()
        {
			this.SetUnboundColumn();
        }

        /// <summary>
		/// Grid UnboundColumn constructor
        /// </summary>
        /// <param name="headerText"> column header text</param>
        /// <param name="key"> column key </param>
        /// <param name="dataType">type of the column </param>
        /// <param name="width"> column width</param>
        public UnboundColumn(string headerText, string key, string dataType, string width): base(headerText, key, dataType, width)
        {
			this.SetUnboundColumn();
        }

        /// <summary>
        /// Grid UnboundColumn constructor
        /// </summary>
        /// <param name="headerText"> column name</param>
        /// <param name="key"> column key </param>
        /// <param name="dataType">type of the column </param>
        /// <param name="width"> column width</param>
        /// <param name="formatter"> formatter </param>
		public UnboundColumn(string headerText, string key, string dataType, string width, string formatter): base(headerText, key, dataType, width, formatter)
        {
            this.SetUnboundColumn();
        }
        #endregion // Constructors

		#region Methods
		/// <summary>
		/// Set unbound flag to be true. 
		/// It is possible when autoGenerateColumns=true and MergeUnboundColumns=true then UnboundColumns values are merged in the data source and indeed they should NOT be marked as unbound in column definitions on the client
		/// </summary>
		/// <param name="isUnbound"></param>
		internal void SetUnboundColumn(bool isUnbound = true)
		{
			SetValue<bool>("unbound", isUnbound);
			if (isUnbound == false)
			{
				SetValue<bool>("unboundDS", true);
			}
		} 
		#endregion

		#region Properties
		/// <summary>
		/// Formula function in the unbound column definition, which will calculate the value based on other cell values in the same row or any generic formula
		/// </summary>
		public string Formula
		{
			get { return GetString("formula"); }
			set { SetString("formula", value); }
		}
		/// <summary>
		/// array of values which could be set for unbound columns at init time
		/// </summary>
		public List<object> UnboundValues
		{
			get { return GetIEnumerable<List<object>>("unboundValues"); }
			set { SetIEnumerable<List<object>>("unboundValues", value); }
		}
		/// <summary>
		/// Gets or sets update mode of the unbound column(this option is applied ONLY when option formula is set). Auto update unbound column value whenever the record/cell is updated
		/// </summary>
		/// <value>
		/// The update mode.
		/// </value>
		public UnboundValuesUpdateMode UpdateMode
		{
			get { return GetString("unboundValuesUpdateMode") == null ? UnboundValuesUpdateMode.Auto : (UnboundValuesUpdateMode)Enum.Parse(typeof(UnboundValuesUpdateMode), GetString("unboundValuesUpdateMode"), true); }
			set { SetString("unboundValuesUpdateMode", value.ToString().ToLower()); }
		}
		/// <summary>
		/// Returns whether column is unbound
		/// </summary>
		public override bool IsUnbound
		{
			get
			{
				return true;
			}
		} 
		#endregion
	}
}