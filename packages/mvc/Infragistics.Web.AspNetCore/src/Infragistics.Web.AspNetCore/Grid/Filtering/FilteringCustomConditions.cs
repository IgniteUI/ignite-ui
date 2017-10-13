using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.Web.Mvc
{
	#region FilteringCustomConditions
	/// <summary>
	/// Class defining custom condition properties
	/// </summary>
	public class FilteringCustomConditions : IModel
	{
		private Dictionary<string, object> repository;

		#region Constructor
		/// <summary>
		/// Initializes a new FilteringCustomConditions object
		/// </summary>
		public FilteringCustomConditions()
		{
			this.repository = new Dictionary<string, object>();
		}
		#endregion //Constructor

		#region Public Methods
		/// <summary>
		/// Adds labelText for the specified condition.
		/// </summary>
		/// <param name="condition"></param>
		/// <param name="conditionProperties"></param>
		public void AddCustomCondition(string condition, FilteringCustomCondition conditionProperties)
		{
			this.repository[condition] = conditionProperties;
		}
		#endregion //Public Methods

		#region From IModel
		/// <summary>
		/// Serializes the object to JSON
		/// </summary>
		/// <returns></returns>
		public string ToJson()
		{
			StringBuilder builder = new StringBuilder();
			builder.Append("{ ");
			foreach (string key in this.repository.Keys)
			{
				if (this.repository[key] is string)
					builder.AppendFormat("{0}: '{1}', ", key, this.repository[key]);
				else
					builder.AppendFormat("{0}: {1}, ", key, (this.repository[key] as IModel).ToJson());
			}
			// remove the trailing ', '
			builder.Length -= 2;
			builder.Append(" }");
			return builder.ToString();
		}
		#endregion //From IModel
	}
	#endregion //FilteringCustomConditions
}