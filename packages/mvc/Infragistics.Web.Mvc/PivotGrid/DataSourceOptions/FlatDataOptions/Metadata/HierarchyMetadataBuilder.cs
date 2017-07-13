using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="HierarchyMetadata"/> model.
	/// </summary>
	public class HierarchyMetadataBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<HierarchyMetadata> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public HierarchyMetadataBuilder(List<HierarchyMetadata> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="HierarchyMetadata"/> to the model collection.
		/// </summary>
		/// <returns></returns>
		public HierarchyMetadataWrapper AddHierarchy()
		{
			HierarchyMetadata item = new HierarchyMetadata();
			this.Model.Add(item);
			return new HierarchyMetadataWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}