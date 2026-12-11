using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Infragistics.Web.Mvc
{
	/// <summary>
	/// wrapper for the <see cref="Infragistics.Web.Mvc.RowEditDialogOptions"/> class
	/// </summary>
	public class RowEditDialogOptionsWrapper
	{
		#region Members
		private RowEditDialogOptions red = new RowEditDialogOptions();
		#endregion //Members

		#region Chained Methods
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.CaptionLabel"/>
		/// </summary>
		/// <param name="label"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper CaptionLabel(string label)
		{
			red.CaptionLabel = label;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.Containment"/>
		/// </summary>
		/// <param name="containment"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper Containment(string containment)
		{
			red.Containment = containment;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.Width"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper Width(string width)
		{
			red.Width = width;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.Height"/>
		/// </summary>
		/// <param name="height"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper Height(string height)
		{
			red.Height = height;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.AnimationDuration"/>
		/// </summary>
		/// <param name="duration"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper AnimationDuration(int? duration)
		{
			red.AnimationDuration = duration;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.ShowReadonlyEditors"/>
		/// </summary>
		/// <param name="show"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper ShowReadonlyEditors(bool? show)
		{
			red.ShowReadonlyEditors = show;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.ShowEditorsForHiddenColumns"/>
		/// </summary>
		/// <param name="show"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper ShowEditorsForHiddenColumns(bool? show)
		{
			red.ShowEditorsForHiddenColumns = show;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.NamesColumnWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper NamesColumnWidth(string width)
		{
			red.NamesColumnWidth = width;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.EditorsColumnWidth"/>
		/// </summary>
		/// <param name="width"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper EditorsColumnWidth(string width)
		{
			red.EditorsColumnWidth = width;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.ShowDoneCancelButtons"/>
		/// </summary>
		/// <param name="show"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper ShowDoneCancelButtons(bool? show)
		{
			red.ShowDoneCancelButtons = show;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.DialogTemplate"/>
		/// </summary>
		/// <param name="template"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper DialogTemplate(string template)
		{
			red.DialogTemplate = template;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.DialogTemplateSelector"/>
		/// </summary>
		/// <param name="selector"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper DialogTemplateSelector(string selector)
		{
			red.DialogTemplateSelector = selector;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.EditorsTemplate"/>
		/// </summary>
		/// <param name="template"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper EditorsTemplate(string template)
		{
			red.EditorsTemplate = template;
			return this;
		}
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions.EditorsTemplateSelector"/>
		/// </summary>
		/// <param name="selector"></param>
		/// <returns></returns>
		public RowEditDialogOptionsWrapper EditorsTemplateSelector(string selector)
		{
			red.EditorsTemplateSelector = selector;
			return this;
		}
		#endregion //Chained Methods

		#region Reference to RowEditDialogOptions
		/// <summary>
		/// <see cref="Infragistics.Web.Mvc.RowEditDialogOptions"/>
		/// </summary>
		public RowEditDialogOptions RowEditDialogOptions
		{
			get
			{
				return this.red;
			}
		}
		#endregion Reference to RowEditDialogOptions
	}
}