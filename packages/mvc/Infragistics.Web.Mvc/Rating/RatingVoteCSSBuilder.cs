using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Builder for <see cref="RatingVoteCSS"/> model.
	/// </summary>
	public class RatingVoteCSSBuilder
	{
		#region Public properties
		/// <summary>
		/// A reference to the model for this builder.
		/// </summary>
		public List<RatingVoteCSS> Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public RatingVoteCSSBuilder(List<RatingVoteCSS> model)
		{
			this.Model = model;
		}
		#endregion //Constructor

		#region Setters (Chaining)
		/// <summary>
		/// Adds a new <see cref="RatingVoteCSS"/> to the model collection
		/// </summary>
		/// <returns></returns>
		public RatingVoteCSSWrapper AddVoteCSS()
		{
			RatingVoteCSS item = new RatingVoteCSS();
			this.Model.Add(item);
			return new RatingVoteCSSWrapper(item);
		}
		#endregion //Setters (Chaining)
	}
}