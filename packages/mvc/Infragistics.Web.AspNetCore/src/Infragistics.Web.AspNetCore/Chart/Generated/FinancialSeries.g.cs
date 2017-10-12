using System;
using System.Collections.Generic;
using System.Collections;
using System.Linq;
using System.Reflection;
#if DNX
using Microsoft.AspNetCore.Mvc;
#else
using System.Web.Mvc;
#endif
#if MOBILE
namespace Infragistics.Web.Mvc.Mobile
#else
namespace Infragistics.Web.Mvc
#endif
{
	///<summary>
	///wrapper around FinancialSeriesModel class
	///</summary>
	public abstract partial class FinancialSeries<T, M, A>
		: Series<T, M, A>
		where T : class
		where M : FinancialSeriesModel, new()
		where A : FinancialSeries<T, M, A>
	{
		///<summary>
		///Sets the brush to use for negative portions of the series.
		///</summary>
		public A NegativeBrush(string negativeBrush)
		{
			this.Model.NegativeBrush = negativeBrush;
			return (A)this;
		}
		///<summary>
		///Sets the brush to use for negative portions of the series.
		///</summary>
		public A NegativeBrush(Action<Brush> action)
		{
			Brush brush = new Brush();
			action(brush);
			this.Model.NegativeBrush = brush.Model.ToJson();
			return (A)this;
		}
		///<summary>
		///Sets the effective x-axis for the current FinancialSeries object.
		///</summary>
		public A XAxis(string xAxis)
		{
			this.Model.XAxis = xAxis;
			return (A)this;
		}
		///<summary>
		///Sets the effective y-axis for the current FinancialSeries object.
		///</summary>
		public A YAxis(string yAxis)
		{
			this.Model.YAxis = yAxis;
			return (A)this;
		}
		///<summary>
		///Sets the open mapping property for the current series object.
		///</summary>
		public A OpenMemberPath(string openMemberPath)
		{
			this.Model.OpenMemberPath = openMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the high mapping property for the current series object.
		///</summary>
		public A HighMemberPath(string highMemberPath)
		{
			this.Model.HighMemberPath = highMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the low mapping property for the current series object.
		///</summary>
		public A LowMemberPath(string lowMemberPath)
		{
			this.Model.LowMemberPath = lowMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the close mapping property for the current series object.
		///</summary>
		public A CloseMemberPath(string closeMemberPath)
		{
			this.Model.CloseMemberPath = closeMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets the volume mapping property for the current series object.
		///</summary>
		public A VolumeMemberPath(string volumeMemberPath)
		{
			this.Model.VolumeMemberPath = volumeMemberPath;
			return (A)this;
		}
		///<summary>
		///Sets whether this category series should allow custom style overrides of its individual visuals.
		///</summary>
		public A IsCustomCategoryStyleAllowed(bool isCustomCategoryStyleAllowed)
		{
			this.Model.IsCustomCategoryStyleAllowed = isCustomCategoryStyleAllowed;
			return (A)this;
		}
		///<summary>
		///Sets the method by which to animate the data into the chart when the chart data source is swapped.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public A TransitionInMode(CategoryTransitionInMode transitionInMode)
		{
			this.Model.TransitionInMode = transitionInMode;
			return (A)this;
		}
		///<summary>
		///Sets whether the series should transition into the plot area when a new data source is assigned.
		///Note: Transitions are not currently supported for stacked series.
		///</summary>
		public A IsTransitionInEnabled(bool isTransitionInEnabled)
		{
			this.Model.IsTransitionInEnabled = isTransitionInEnabled;
			return (A)this;
		}
	}
}
