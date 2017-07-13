using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class RadioButtonGroupRenderer: MobileRendererBase
	{
		#region Constructor
		public RadioButtonGroupRenderer(HtmlHelper helper, RadioButtonGroupModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._radioButtonGroup = model;
		}
		#endregion //Constructor

		#region Members
		private RadioButtonGroupModel _radioButtonGroup;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				return "fieldset";
			}
		}
		
		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get { return string.Empty; }
		}
		
		#endregion //Public Properties

		#region Overrides

		/// <summary>
		/// This handled in order to render the options
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			string optionsHtml = "";
			if (!string.IsNullOrEmpty(this._radioButtonGroup.Text))
			{
				optionsHtml += "<legend>" + this._radioButtonGroup.Text + "</legend>";
			}
			// name, which is used to persist client value between postbacks
			string id = this._radioButtonGroup.InputName;
			if (string.IsNullOrEmpty(id))
				id = this._radioButtonGroup.ID;
			string itemID;
			int? selIndex = this._radioButtonGroup.SelectedIndex;
			string selectedID = selIndex.HasValue ? null : this._radioButtonGroup.SelectedID;
			List<RadioButtonModel> items = this._radioButtonGroup.Items;
			int count = items == null ? 0 : items.Count;
			int index = -1;
			RadioButtonModel item;
			// ensure item.GroupName, item.Index and verify group.SelectedIndex: last selected item wins.
			while (++index < count)
			{
				item = items[index];
				item.GroupName = id;
				itemID = item.ID;
				if (string.IsNullOrEmpty(itemID))
					itemID = index.ToString(CultureInfo.InvariantCulture);
				item.Value = itemID;
				if (!selIndex.HasValue && itemID.Equals(selectedID))
					selIndex = index;
				if (item.Selected.HasValue)
				{
					if (item.Selected.Value)
					{
						selIndex = index;
						selectedID = null;
					}
					else if (selIndex.HasValue && selIndex.Value == index)
						selIndex = -1;
				}
			}
			// synchronize item.Selected with group.SelectedIndex and render item
			index = -1;
			while (++index < count)
			{
				item = items[index];
				item.Selected = selIndex.HasValue && index == selIndex.Value;
				if (this._radioButtonGroup.Mini != null && item.Mini == null)
					item.Mini = this._radioButtonGroup.Mini;
				item.UseNative = this._radioButtonGroup.UseNative;
				if (!string.IsNullOrEmpty(this._radioButtonGroup.Theme) && string.IsNullOrEmpty(item.Theme))
					item.Theme = this._radioButtonGroup.Theme;
				RadioButtonRenderer subRenderer = new RadioButtonRenderer(this.Helper, item);
				optionsHtml += subRenderer.Render();
			}
			tag.InnerHtml = optionsHtml;
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "controlgroup";
			}
		}
		#endregion

	}
}