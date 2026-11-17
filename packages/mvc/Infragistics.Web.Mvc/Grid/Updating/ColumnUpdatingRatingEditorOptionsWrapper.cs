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
	/// Rating editor options for column updating.
	/// </summary>
	public class ColumnUpdatingRatingEditorOptionsWrapper
	{
		#region Properties
		/// <summary>
		/// A reference to the model for this wrapper.
		/// </summary>
		public ColumnUpdatingRatingEditorOptions Model { get; set; }
		#endregion

		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="model"></param>
		public ColumnUpdatingRatingEditorOptionsWrapper(ColumnUpdatingRatingEditorOptions model)
		{
			this.Model = model;
		}
		#endregion

		#region Shared Setters
		/// <summary>
		/// <see cref="ColumnUpdatingRatingEditorOptions.VoteCount"/>
		/// </summary>
		/// <param name="count"></param>
		/// <returns></returns>
		public ColumnUpdatingRatingEditorOptionsWrapper VoteCount(int? count)
		{
			this.Model.VoteCount = count;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnUpdatingRatingEditorOptions.ValueAsPercent"/>
		/// </summary>
		/// <param name="enable"></param>
		/// <returns></returns>
		public ColumnUpdatingRatingEditorOptionsWrapper ValueAsPercent(bool? enable)
		{
			this.Model.ValueAsPercent = enable;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnUpdatingRatingEditorOptions.SwapDirection"/>
		/// </summary>
		/// <param name="enable"></param>
		/// <returns></returns>
		public ColumnUpdatingRatingEditorOptionsWrapper SwapDirection(bool? enable)
		{
			this.Model.SwapDirection = enable;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnUpdatingRatingEditorOptions.Precision"/>
		/// </summary>
		/// <param name="type"></param>
		/// <returns></returns>
		public ColumnUpdatingRatingEditorOptionsWrapper Precision(RatingPrecision? type)
		{
			this.Model.Precision = type;
			return this;
		}

		/// <summary>
		/// <see cref="ColumnUpdatingRatingEditorOptions.ValidatorOptions"/>
		/// </summary>
		/// <param name="wrapperAction"></param>
		/// <returns></returns>
		public ColumnUpdatingRatingEditorOptionsWrapper ValidatorOptions(Action<EditorValidatorOptionsWrapper> wrapperAction)
		{
			EditorValidatorOptionsWrapper wrapper = new EditorValidatorOptionsWrapper(this.Model.ValidatorOptions);
			wrapperAction(wrapper);
			return this;
		}
		#endregion
	}
}