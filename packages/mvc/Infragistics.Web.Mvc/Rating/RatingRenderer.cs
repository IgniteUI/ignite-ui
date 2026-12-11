using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc
{
	internal class RatingRenderer: RendererBase
	{
		#region Constructor
		public RatingRenderer(HtmlHelper helper, RatingModel model)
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
			string id = this._model.InputName, customID = this._model.ID;
			if (string.IsNullOrEmpty(id))
				id = customID;
			// try to check if ID is a custom value
			// if it is, then use it instead of InputName
			else if (!string.IsNullOrEmpty(customID))
			{
				int i = id.LastIndexOf(customID);
				if (i < 0 || id.Length != i + customID.Length || (i > 0 && char.IsLetterOrDigit(id[i - 1])))
					id = customID;
			}
			if (string.IsNullOrEmpty(id))
			{
				id = this._helper.GenerateSequentialID("Rating");
			}
			if (string.IsNullOrEmpty(this._model.InputName))
			{
				this._model.InputName = id;
			}
			//set the decimal separator to be used for storing the value - "_vsFormat" option
			this._model.ServerDecimalSeparator = 
				CultureInfo.CurrentCulture.NumberFormat.NumberDecimalSeparator;

			TagBuilder input = new TagBuilder("input");
			input.MergeAttribute("name", this._model.InputName);
			input.MergeAttribute("type", "hidden");
			TagBuilder div = new TagBuilder("div");
			div.MergeAttribute("id", id);
			div.MergeAttributes(this._model.HtmlAttributes);
			div.InnerHtml = input.ToString(TagRenderMode.SelfClosing);

			StringBuilder builder = new StringBuilder();
			builder.Append(div.ToString(TagRenderMode.Normal));
			builder.Append("\n");
			builder.Append("<script type=\"text/javascript\">");
			builder.Append(this.StartString());
			builder.Append("$('#");
			id = id.Replace(".", "\\\\.").Replace("[", "\\\\[").Replace("]", "\\\\]").Replace(":", "\\\\:");
			builder.Append(id);
			builder.Append("').igRating(");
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
		private RatingModel _model;
		private HtmlHelper _helper;
		#endregion

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get
			{
				return "igRating";
			}
		}

		#endregion //Public Properties

	}
}