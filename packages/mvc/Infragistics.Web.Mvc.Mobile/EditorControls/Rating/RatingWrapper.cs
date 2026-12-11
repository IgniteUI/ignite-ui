#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc.Mobile
{
	/// <summary>
	/// Wrapper for <see cref="Infragistics.Web.Mvc.Mobile.RatingModel"/> model.
	/// </summary>
	public class RatingWrapper
	{
		#region Members
		private HtmlHelper _helper;
		#endregion // Members

		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public RatingModel Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="helper"></param>
		public RatingWrapper(HtmlHelper helper)
		{
			this._helper = helper;
			this.Model = new RatingModel();
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Gets/sets the ID of the rating model
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public RatingWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}


		/// <summary>
		/// <see cref="RatingModel.Value"/>
		/// </summary>
		/// <param name="value"></param>
		/// <returns></returns>
		public RatingWrapper Value(double? value)
		{
			this.Model.Value = value;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.VoteCount"/>
		/// </summary>
		/// <param name="voteCount"></param>
		/// <returns></returns>
		public RatingWrapper VoteCount(int? voteCount)
		{
			this.Model.VoteCount = voteCount;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.ReadOnly"/>
		/// </summary>
		/// <param name="readOnly"></param>
		/// <returns></returns>
		public RatingWrapper ReadOnly(bool? readOnly)
		{
			this.Model.ReadOnly = readOnly;
			return this;
		}


		/// <summary>
		/// <see cref="RatingModel.VoteWidth"/>
		/// </summary>
		/// <param name="voteWidth"></param>
		/// <returns></returns>
		public RatingWrapper VoteWidth(int? voteWidth)
		{
			this.Model.VoteWidth = voteWidth;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.VoteHeight"/>
		/// </summary>
		/// <param name="voteHeight"></param>
		/// <returns></returns>
		public RatingWrapper VoteHeight(int? voteHeight)
		{
			this.Model.VoteHeight = voteHeight;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.HtmlAttributes"/>
		/// </summary>
		/// <param name="htmlAttributes"></param>
		/// <returns></returns>
		public RatingWrapper HtmlAttributes(IDictionary<string, object> htmlAttributes)
		{
			this.Model.HtmlAttributes = htmlAttributes;
			return this;
		}

		#endregion //Setters (Chaining)

		#region Public Methods
		/// <summary>
		/// Render the rating widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns></returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new RatingRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}