using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="RatingVoteCSS"/> model.
	/// </summary>
	public class RatingVoteCSSWrapper
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public RatingVoteCSS Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public RatingVoteCSSWrapper(RatingVoteCSS model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// <see cref="RatingVoteCSS.ItemIndex"/>
		/// </summary>
		/// <param name="itemIndex"></param>
		/// <returns></returns>
		public RatingVoteCSSWrapper ItemIndex(int itemIndex)
		{
			this.Model.ItemIndex = itemIndex;
			return this;
		}

		/// <summary>
		/// <see cref="RatingVoteCSS.EmptyCss"/>
		/// </summary>
		/// <param name="emptyCss"></param>
		/// <returns></returns>
		public RatingVoteCSSWrapper EmptyCss(string emptyCss)
		{
			this.Model.EmptyCss = emptyCss;
			return this;
		}

		/// <summary>
		/// <see cref="RatingVoteCSS.SelectedCss"/>
		/// </summary>
		/// <param name="selectedCss"></param>
		/// <returns></returns>
		public RatingVoteCSSWrapper SelectedCss(string selectedCss)
		{
			this.Model.SelectedCss = selectedCss;
			return this;
		}

		/// <summary>
		/// <see cref="RatingVoteCSS.HoverCss"/>
		/// </summary>
		/// <param name="hoverCss"></param>
		/// <returns></returns>
		public RatingVoteCSSWrapper HoverCss(string hoverCss)
		{
			this.Model.HoverCss = hoverCss;
			return this;
		}
		#endregion //Setters (Chaining)
	}
}