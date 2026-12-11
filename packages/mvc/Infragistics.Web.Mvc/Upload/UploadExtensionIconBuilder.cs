using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="UploadExtensionIcon"/> model.
	/// </summary>
	public class UploadExtensionIconBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<UploadExtensionIcon> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public UploadExtensionIconBuilder(List<UploadExtensionIcon> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="UploadExtensionIcon"/> to the model collection
		/// </summary>
		/// <returns></returns>
		public UploadExtensionIconWrapper AddExtensionIcon()
		{
			UploadExtensionIcon item = new UploadExtensionIcon();
			this.Model.Add(item);
			return new UploadExtensionIconWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}