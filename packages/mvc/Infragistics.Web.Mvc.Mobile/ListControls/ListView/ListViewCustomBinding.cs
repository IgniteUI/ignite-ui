#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Web;
#endregion usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewCustomBinding
	/// <summary>
	/// A list view custom binding
	/// </summary>
	[Serializable]
	public class ListViewCustomBinding : MobileModelBase
	{
		// #region Members

		bool _nullable = false;
		// #endregion

		#region Constructors
		/// <summary>
		/// default constructor
		/// </summary>
		public ListViewCustomBinding()
		{

		}

		/// <summary>
		/// Constructs a binding with the given field name and data type
		/// </summary>
		/// <param name="fieldName"> column key </param>
		/// <param name="dataType">type of the binding's data</param>
		public ListViewCustomBinding(string fieldName, string dataType)
		{
			this.FieldName = fieldName;
			this.DataType = dataType;
		}

		/// <summary>
		/// Constructs a binding with the given field name, data type, and format
		/// </summary>
		/// <param name="fieldName"> column key </param>
		/// <param name="dataType">type of the binding's data</param>
		/// <param name="format">format to display this binding's data in</param>
		public ListViewCustomBinding(string fieldName, string dataType, string format)
		{
			this.FieldName = fieldName;
			this.DataType = dataType;
			this.Format = format;
		}

		#endregion // Constructors

		#region Properties

		/// <summary>
		/// data key for the binding 
		/// </summary>
		public string FieldName
		{
			get { return GetString("fieldName"); }
			set { SetString("fieldName", value); }
		}
		/// <summary>
		/// data type (number, string, date, bool)
		/// </summary>
		public string DataType
		{
			get { return GetString("dataType"); }
			set { SetString("dataType", value); }
		}

		/// <summary>
		/// Gets/sets a string used to format this value before displaying in a template
		/// </summary>
		public string Format
		{
			get { return GetString("format"); }
			set { SetString("format", value); }
		}


		internal bool Nullable
		{
			get { return this._nullable; }
			set { this._nullable = value; }
		}
		#endregion // Properties

		/// <summary>
		/// 
		/// </summary>
		/// <param name="obj"></param>
		/// <returns></returns>
		public override bool Equals(object obj)
		{
			ListViewCustomBinding c = obj as ListViewCustomBinding;
			if (c == null)
			{
				return false;
			}
			return c.FieldName == this.FieldName;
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
	#endregion // ListViewCustomBinding
}