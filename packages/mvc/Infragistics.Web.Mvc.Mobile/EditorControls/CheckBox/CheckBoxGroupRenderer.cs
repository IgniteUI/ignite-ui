using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Text;
using System.Web.Mvc;
using System.Globalization;

namespace Infragistics.Web.Mvc.Mobile
{
	internal class CheckBoxGroupRenderer: MobileRendererBase
	{
		#region Constructor
		public CheckBoxGroupRenderer(HtmlHelper helper, CheckBoxGroupModel model) : base (helper, model)
		{
			if (model == null)
				throw new ArgumentNullException("model");

			this._checkBoxGroup = model;
		}
		#endregion //Constructor

		#region Members
		private CheckBoxGroupModel _checkBoxGroup;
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
			if (!string.IsNullOrEmpty(this._checkBoxGroup.Text))
			{
				optionsHtml += "<legend>" + this._checkBoxGroup.Text + "</legend>";
			}
			// name, which is used to persist client value between postbacks
			string id = this._checkBoxGroup.InputName;
			//
			string[] selIDs = this._checkBoxGroup.CheckedIDs;
			string itemID;
			int selLength = selIDs == null ? -1 : selIDs.Length;
			List<CheckBoxModel> items = this._checkBoxGroup.Items;
			int count = items == null ? 0 : items.Count;
			int i, index = -1;
			CheckBoxModel item;
			// ensure item.GroupName, item.Index and verify group.SelectedIndex: last selected item wins.
			while (++index < count)
			{
				item = items[index];
				item.InputName = id;
				itemID = item.ID;
				if (string.IsNullOrEmpty(itemID))
					itemID = index.ToString(CultureInfo.InvariantCulture);
				// set identifier of item, which is used to persist client state
				item.Value = itemID;
				// check if selection was set on client
				if (!item.Checked.HasValue && selLength > -1)
				{
					i = selLength;
					while (i-- > 0)
					{
						if (itemID.Equals(selIDs[i]))
						{
							item.Checked = true;
							break;
						}
					}
				}
				if (this._checkBoxGroup.Mini != null && item.Mini == null)
					item.Mini = this._checkBoxGroup.Mini;
				if (!string.IsNullOrEmpty(this._checkBoxGroup.Theme) && string.IsNullOrEmpty(item.Theme))
					item.Theme = this._checkBoxGroup.Theme;
				CheckBoxRenderer subRenderer = new CheckBoxRenderer(this.Helper, item);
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