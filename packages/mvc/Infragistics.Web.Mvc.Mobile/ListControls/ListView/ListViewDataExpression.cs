#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
#endregion // usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region ListViewDataExpression
	/// <summary>
    /// class that describes an expression that will be applied to a field name
    /// </summary>
	public class ListViewDataExpression : MobileModelBase
    {
        #region Public Properties
		/// <summary>
		/// The fieldName
		/// </summary>
		public string FieldName
		{
			get { return GetString("fieldName"); }
			set { SetString("fieldName", value); }
		}

        #endregion // Public properties

	}
    #endregion // FilterExpression
}