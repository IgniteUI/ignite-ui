using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="DimensionMetadata"/> model.
	/// </summary>
	public class DimensionMetadataBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<DimensionMetadata> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public DimensionMetadataBuilder(List<DimensionMetadata> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="DimensionMetadata"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public DimensionMetadataWrapper AddDimension()
		{
			DimensionMetadata item = new DimensionMetadata();
			this.Model.Add(item);
			return new DimensionMetadataWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}