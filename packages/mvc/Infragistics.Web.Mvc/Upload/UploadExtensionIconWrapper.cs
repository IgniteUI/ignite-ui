using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="UploadExtensionIcon"/> model.
	/// </summary>
	public class UploadExtensionIconWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public UploadExtensionIcon Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public UploadExtensionIconWrapper(UploadExtensionIcon model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="UploadExtensionIcon.Extensions"/>
		/// </summary>
		/// <param name="extensions"></param>
		/// <returns></returns>
		public UploadExtensionIconWrapper Extensions(List<string> extensions)
		{
			this.Model.Extensions = extensions;
			return this;
		}

		/// <summary>
		/// <see cref="UploadExtensionIcon.CSS"/>
		/// </summary>
		/// <param name="cSS"></param>
		/// <returns></returns>
		public UploadExtensionIconWrapper CSS(string cSS)
		{
			this.Model.CSS = cSS;
			return this;
		}

		/// <summary>
		/// <see cref="UploadExtensionIcon.Default"/>
		/// </summary>
		/// <param name="def"></param>
		/// <returns></returns>
		public UploadExtensionIconWrapper Default(bool? def)
		{
			this.Model.Default = def;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}