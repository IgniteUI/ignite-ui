using Microsoft.AspNetCore.Mvc.Rendering;
using System;
using System.Text;


#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	internal class ValidatorRenderer: RendererBase
	{
		#region Constructor
		public ValidatorRenderer(IHtmlHelper helper, ValidatorModel model): base(helper)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._helper = helper;
			this._model = model;
		}
		#endregion //Constructor

		#region Public Methods
		public string Render()
		{
			if (string.IsNullOrEmpty(this._model.ID))
				throw new InvalidOperationException(SR.GetString("Validator_CannotRenderEmptyId"));

			StringBuilder builder = new StringBuilder();
			builder.Append("<script type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			string id = this._model.ID.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
			builder.Append(id);
			builder.Append("').igValidator(");
			builder.Append(this._model.ToJson());
			builder.Append(");");
			builder.Append(this.EndString());
			builder.Append("</script>");

	#if TRIAL
			builder.Append(ScriptFile.GetWatermarkScript());
	#endif

			return builder.ToString();
		}
		#endregion //Public Methods

		#region Members
        private ValidatorModel _model;
		private IHtmlHelper _helper;
		#endregion

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return "igValidator"; }
		}

		#endregion //Public Properties

	}
}