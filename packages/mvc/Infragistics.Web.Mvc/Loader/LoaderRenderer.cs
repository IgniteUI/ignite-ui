using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	internal class LoaderRenderer
	{
		#region Constructor
		public LoaderRenderer(HtmlHelper helper, LoaderModel model)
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
			StringBuilder builder = new StringBuilder();

			builder.Append("<script type=\"text/javascript\">$.ig.loader(");
			builder.Append(this._model.ToJson());
			builder.Append(");</script>");

			return builder.ToString();
		}
		#endregion //Public Methods

		#region Members
		private LoaderModel _model;
		private HtmlHelper _helper;
		#endregion
	}
}