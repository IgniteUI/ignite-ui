using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class SelectMenuRenderer: FormWidgetRendererBase
	{
		#region Constructor
		public SelectMenuRenderer(HtmlHelper helper, SelectMenuModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._selectMenu = model;
		}
		#endregion //Constructor

		#region Members
		private SelectMenuModel _selectMenu;
		#endregion

		#region Public Properties
		/// <summary>
		/// Returns the tag name to render for the main element
		/// </summary>
		protected override string TagName
		{
			get
			{
				return "select";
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
			bool multi = this._selectMenu.Multiple;
			List<SelectMenuItem> items = this._selectMenu.Items;
			SelectMenuItem item;
			int i = -1, count = (items == null) ? 0 : items.Count;
			bool hasSel = false;
			string[] selValues = this._selectMenu.SelectedValues;
			// check selected items
			while (++i < count)
			{
				item = items[i];
				if (item.Selected.HasValue && item.Selected.Value)
				{
					// do not allow more than 1 selected item
					if (!multi && hasSel)
						item.Selected = null;
					// menu already has selection
					hasSel = true;
					// do not use client selection
					if (!multi)
						selValues = null;
				}
			}
			string name = this._selectMenu.InputName;
			if (!string.IsNullOrEmpty(name))
				tag.MergeAttribute("name", name);
			if (this._selectMenu.Multiple)
				tag.MergeAttribute("multiple", "multiple");
			bool needToCloseOptGroup = false;
			int iSel, selLen = selValues == null ? 0 : selValues.Length;
			i = -1;
			while (++i < count)
			{
				item = items[i];
				if (!hasSel || multi)
				{
					for (iSel = 0; iSel < selLen; iSel++)
					{
						if (!string.IsNullOrEmpty(selValues[iSel]) && selValues[iSel].Equals(items[i].Value))
						{
							selValues[iSel] = null;
							if (!item.Selected.HasValue)
								item.Selected = true;
							if (item.Selected.Value)
								hasSel = !multi;
							break;
						}
					}
				}
				optionsHtml += item.Render(needToCloseOptGroup);
				needToCloseOptGroup |= item is SelectMenuGroupOption;
			}
			if (needToCloseOptGroup)
				optionsHtml += "</optgroup>";

			tag.InnerHtml = optionsHtml;
		}

		/// <summary>
		/// Takes in the html of the base element, adds the label, and returns that html
		/// </summary>
		/// <param name="baseElement">The html string of the main element of the widget</param>
		/// <returns>The entire html string to render</returns>
		protected override string AddLabel(string baseElement)
		{
			TagBuilder label = new TagBuilder("label");
			label.MergeAttribute("for", this._selectMenu.ID);
			if (this._selectMenu.HideLabel)
				label.MergeAttribute("class", "ui-hidden-accessible");
			if (!string.IsNullOrEmpty(this._selectMenu.Label))
				label.InnerHtml = this._selectMenu.Label;
			if (_selectMenu.LabelAlignment == Alignment.Right || _selectMenu.LabelAlignment == Alignment.Left)
				label.MergeAttribute("style", "width:inherit;");
			if (_selectMenu.LabelAlignment == Alignment.Top || _selectMenu.LabelAlignment == Alignment.Left)
				baseElement = label.ToString() + baseElement;
			else
				baseElement = baseElement + label.ToString();
			if (_selectMenu.LabelAlignment == Alignment.Right || _selectMenu.LabelAlignment == Alignment.Left)
				baseElement = "<div data-" + MobileModelBase.JQueryMobileNamespace + "role='fieldcontain'>" + baseElement + "</div>";
			return baseElement;
		}
		
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return string.Empty;
			}
		}
		#endregion

	}
}