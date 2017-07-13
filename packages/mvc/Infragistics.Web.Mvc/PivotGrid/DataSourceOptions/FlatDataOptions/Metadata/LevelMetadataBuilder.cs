using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="LevelMetadata"/> model.
	/// </summary>
	public class LevelMetadataBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<LevelMetadata> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public LevelMetadataBuilder(List<LevelMetadata> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="LevelMetadata"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public LevelMetadataWrapper AddLevel()
		{
			LevelMetadata item = new LevelMetadata();
			this.Model.Add(item);
			return new LevelMetadataWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}