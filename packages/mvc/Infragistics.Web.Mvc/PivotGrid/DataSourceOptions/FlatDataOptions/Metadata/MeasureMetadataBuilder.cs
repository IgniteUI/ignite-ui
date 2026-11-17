using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="MeasureMetadata"/> model.
	/// </summary>
	public class MeasureMetadataBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<MeasureMetadata> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public MeasureMetadataBuilder(List<MeasureMetadata> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="MeasureMetadata"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public MeasureMetadataWrapper AddMeasure()
		{
			MeasureMetadata item = new MeasureMetadata();
			this.Model.Add(item);
			return new MeasureMetadataWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}