using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class RatingRenderer: MobileRendererBase
	{
		#region Constructor
		public RatingRenderer(HtmlHelper helper, RatingModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._rating = model;
		}
		#endregion //Constructor


		#region Members
		private RatingModel _rating;
		#endregion

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return "igmRating"; }
		}

		#endregion //Public Properties

		#region Overrides
		/// <summary>
		/// This is called to adjust the html or attributes of the html that will be rendered
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			tag.MergeAttributes(this._rating.HtmlAttributes);
			string id = this._rating.InputName;
			// render name, which is used to persist client value between postbacks
			if (!string.IsNullOrEmpty(id))
			{
				TagBuilder input = new TagBuilder("input");
				input.MergeAttribute("name", id);
				input.MergeAttribute("type", "hidden");
				tag.InnerHtml = input.ToString(TagRenderMode.Normal);
			}
		}

		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			if (this._rating.FixedClientEvents != null && this._rating.FixedClientEvents.Keys.Count > 0)
			{
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append("$(document).bind('_igRatingOptions', function (evnt, args) {\r\n");
				builder.Append("\tif (args.element && args.element[0] && args.element[0].id === '" + this._rating.ID + "') {\r\n");
				builder.Append("\t\t$.extend(args.options, {");
				foreach (KeyValuePair<string, string> kvp in this._rating.FixedClientEvents)
				{
					builder.Append(kvp.Key + ":" + kvp.Value + ",");
				}
				builder.Append("});\r\n");
				builder.Append("\t}\r\n");
				builder.Append("});\r\n");
				builder.Append("</script>\r\n");
			}
		}

		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "igrating";
			}
		}
		#endregion

	}
}