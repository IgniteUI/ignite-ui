using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="LevelSortDirection"/> model.
	/// </summary>
	public class LevelSortDirectionBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<LevelSortDirection> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public LevelSortDirectionBuilder(List<LevelSortDirection> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="LevelSortDirection"/> to the model collection.
		/// </summary>
		/// <returns></returns>
        public LevelSortDirectionWrapper AddLevelSortDirection()
		{
			LevelSortDirection item = new LevelSortDirection();
			this.Model.Add(item);
			return new LevelSortDirectionWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}