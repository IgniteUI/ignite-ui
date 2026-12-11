namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="ComboLoadOnDemandSettings"/> model.
	/// </summary>
	public class ComboLoadOnDemandSettingsWrapper
	{
		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ComboLoadOnDemandSettings Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ComboLoadOnDemandSettingsWrapper(ComboLoadOnDemandSettings model)
		{
			this.Model = model;
		}
		#endregion 

		#region Setters
		/// <summary>
		/// <see cref="ComboLoadOnDemandSettings.PageSize"/>
		/// </summary>
		/// <param name="pageSize"></param>
		/// <returns></returns>
		public ComboLoadOnDemandSettingsWrapper PageSize(int? pageSize)
		{
			this.Model.PageSize = pageSize;
			return this;
		}

		/// <summary>
		/// <see cref="ComboLoadOnDemandSettings.Enabled"/>
		/// </summary>
		/// <param name="enabled"></param>
		/// <returns></returns>
		public ComboLoadOnDemandSettingsWrapper Enabled(bool? enabled)
		{
			this.Model.Enabled = enabled;
			return this;
		}
		#endregion
	}
}