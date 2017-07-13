#region using
using System;
using System.Web.Mvc;
using System.Text;
using System.Web.Routing;
using System.Collections;
using System.Collections.Generic;
#endregion

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// Wrapper for <see cref="RatingModel"/> model.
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
		/// <see cref="RatingModel.ID"/>
		/// </summary>
		/// <param name="id"></param>
		/// <returns></returns>
		public RatingWrapper ID(string id)
		{
			this.Model.ID = id;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.InputName"/>
		/// </summary>
		/// <param name="inputName"></param>
		/// <returns></returns>
		public RatingWrapper InputName(string inputName)
		{
			this.Model.InputName = inputName;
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
		/// <see cref="RatingModel.Vertical"/>
		/// </summary>
		/// <param name="vertical"></param>
		/// <returns></returns>
		public RatingWrapper Vertical(bool? vertical)
		{
			this.Model.Vertical = vertical;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.Precision"/>
		/// </summary>
		/// <param name="precision"></param>
		/// <returns></returns>
		public RatingWrapper Precision(RatingPrecision? precision)
		{
			this.Model.Precision = precision;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.Disabled"/>
		/// </summary>
		/// <param name="disabled"></param>
		/// <returns></returns>
		public RatingWrapper Disabled(bool? disabled)
		{
			this.Model.Disabled = disabled;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.SwapDirection"/>
		/// </summary>
		/// <param name="swapDirection"></param>
		/// <returns></returns>
		public RatingWrapper SwapDirection(bool? swapDirection)
		{
			this.Model.SwapDirection = swapDirection;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.Focusable"/>
		/// </summary>
		/// <param name="focusable"></param>
		/// <returns></returns>
		public RatingWrapper Focusable(bool? focusable)
		{
			this.Model.Focusable = focusable;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.VoteItemWidth"/>
		/// </summary>
		/// <param name="voteItemWidth"></param>
		/// <returns></returns>
		public RatingWrapper VoteItemWidth(int? voteItemWidth)
		{
			this.Model.VoteItemWidth = voteItemWidth;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.VoteItemHeight"/>
		/// </summary>
		/// <param name="voteItemHeight"></param>
		/// <returns></returns>
		public RatingWrapper VoteItemHeight(int? voteItemHeight)
		{
			this.Model.VoteItemHeight = voteItemHeight;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.ValueAsPercent"/>
		/// </summary>
		/// <param name="valueAsPercent"></param>
		/// <returns></returns>
		public RatingWrapper ValueAsPercent(bool? valueAsPercent)
		{
			this.Model.ValueAsPercent = valueAsPercent;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.RoundedDecimalPlaces"/>
		/// </summary>
		/// <param name="roundedDecimalPlaces"></param>
		/// <returns></returns>
		public RatingWrapper RoundedDecimalPlaces(int? roundedDecimalPlaces)
		{
			this.Model.RoundedDecimalPlaces = roundedDecimalPlaces;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.Theme"/>
		/// </summary>
		/// <param name="theme"></param>
		/// <returns></returns>
		public RatingWrapper Theme(string theme)
		{
			this.Model.Theme = theme;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.PrecisionZeroVote"/>
		/// </summary>
		/// <param name="partOfZeroVote"></param>
		/// <returns></returns>
		public RatingWrapper PrecisionZeroVote(double partOfZeroVote)
		{
			this.Model.PrecisionZeroVote = partOfZeroVote;
			return this;
		}

		/// <summary>
		/// <see cref="RatingModel.CssVotes"/>
		/// </summary>
		/// <param name="builderAction"></param>
		/// <returns></returns>
		public RatingWrapper CssVotes(Action<RatingVoteCSSBuilder> builderAction)
		{
			this.Model.CssVotes.Clear();
			RatingVoteCSSBuilder builder = new RatingVoteCSSBuilder(this.Model.CssVotes);
			builderAction(builder);
			return this;
		}
		#endregion //Setters (Chaining)

		#region Setter: ValidatorOptions
		/// <summary>
		/// <see cref="RatingModel.ValidatorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
        public RatingWrapper ValidatorOptions(Action<EditorValidatorOptionsWrapper> wrapperAction)
		{
			if (wrapperAction == null)
				this.Model.ValidatorOptions = null;
			else
			{
                EditorValidatorOptionsWrapper wrapper = new EditorValidatorOptionsWrapper(this.Model.ValidatorOptions);
				wrapperAction(wrapper);
			}
			return this;
		}
		#endregion

		#region Setters: ClientEvents
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#else
		/// <summary>
		/// <see cref="ModelWidgetBase.ClientEvents"/>
		/// </summary>
		/// <param name="events"></param>
		/// <returns></returns>
#endif
		public RatingWrapper ClientEvents(Dictionary<string, string> events)
		{
			this.Model.ClientEvents = events;
			return this;
		}
#if MOBILE
		/// <summary>
		/// <see cref="MobileModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#else
		/// <summary>
		/// <see cref="ModelWidgetBase.AddClientEvent"/>
		/// </summary>
		/// <param name="eventName"></param>
		/// <param name="jsFunction"></param>
		/// <returns></returns>
#endif
		public RatingWrapper AddClientEvent(string eventName, string jsFunction)
		{
			this.Model.AddClientEvent(eventName, jsFunction);
			return this;
		}
		#endregion

		#region Public Methods
		/// <summary>
		/// Render the rating widget with the accumulated model changes in the wrapper.
		/// </summary>
		/// <returns>A HTML div with an input inside it and a script tag bellow the div that adds the video player widget to the div.</returns>
		public MvcHtmlString Render()
		{
			return MvcHtmlString.Create(new RatingRenderer(this._helper, this.Model).Render());
		}
		#endregion // Public Methods
	}
}