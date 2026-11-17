#region usings
using System;
using System.Collections.Generic;
//using System.Linq;
using System.Text;
using System.Web;
using System.Web.Mvc;
using System.Web.Script.Serialization;
using System.Collections;
using System.Web.UI;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
    #region ListViewRenderer
    /// <summary>
    /// renders initial javascript for the control
    /// </summary>
    public class ListViewRenderer : MobileRendererBase
    {
        #region Members
		private Hashtable _templateSelectors;
		private Hashtable _clientEvents;
        #endregion

        #region Constructor
        /// <summary>
        /// Default constructor
        /// </summary>
		public ListViewRenderer()
			: base()
		{
			_templateSelectors = new Hashtable();
			_clientEvents = new Hashtable();
		}

        /// <summary>
        /// list view renderer constructur
        /// </summary>
		/// <param name="helper"></param>
        /// <param name="model"></param>
		public ListViewRenderer(HtmlHelper helper, IListViewModel model)
			: base(helper, model as MobileModelBase)
		{
			this.Model = model;
			_templateSelectors = new Hashtable();
			_clientEvents = new Hashtable();
		}
        #endregion //Constructor

		#region Public Properties

		/// <summary>
		/// Resource string for the widget. Used in the loader dependent script generation.
		/// </summary>
		public override string Resource
		{
			get
			{
				StringBuilder res = new StringBuilder("igmList");
				/* DAY 10/03/12 123536- In HierarchicalListView when we use the loader and enable different features for the root and child then the features enabled for the child are not rendered */
				List<string> features = new List<string>();
				GetFeatures(features, this.Model.ChildLayout);
				foreach (ListViewFeature feature in this.Model.Features)
				{
					if (!features.Contains(feature.Name))
						features.Add(feature.Name);
				}
				foreach (string feature in features)
				{
					res.Append(".");
					res.Append(feature);
				}
				return res.ToString();
			}
		}
		private void GetFeatures(List<string> features, IListViewChildLayoutModel child)
		{
			if (child == null || string.IsNullOrEmpty(child.Key))
				return;
			foreach (ListViewFeature feature in (child as ListViewModel).Features)
			{
				if (!features.Contains(feature.Name))
					features.Add(feature.Name);
			}
			GetFeatures(features, child.ChildLayout);
		}

        /// <summary>
        /// reference to the listview model
        /// </summary>
		public IListViewModel Model { get; set; }

		private ListViewModel List { get { return Model as ListViewModel; } }

		#endregion //Public Properties

        /// <summary>
        /// renders the initialization string
        /// </summary>
        /// <returns></returns>
        public string Render(IListViewModel model)
        {
            this.Model = model;
            return this.Render();
		}


		#region Overrides
		/// <summary>
		/// Returns the role name for the widget
		/// </summary>
		protected override string RoleName
		{
			get
			{
				return "iglistview";
			}
		}

		/// <summary>
		/// This is called to adjust the html or attributes of the html that will be rendered
		/// </summary>
		protected override void BeforeRenderingElement(TagBuilder tag)
		{
			base.BeforeRenderingElement(tag);
			TagBuilder ul = new TagBuilder("ul");
			AddEvents(this.List);
			RenderChild(this.Model.ChildLayout, ul);
			RenderTemplates(this.Model, ul);
			tag.InnerHtml = ul.ToString(TagRenderMode.Normal);
		}

		private void RenderChild(IListViewChildLayoutModel childList, TagBuilder tag)
		{
			if (!string.IsNullOrEmpty(childList.Key))
			{
				TagBuilder li = new TagBuilder("li");
				AddEvents(childList);
				li.MergeAttribute("style", "display:none;");
				TagBuilder child = new TagBuilder("ul");
				child.MergeAttribute("data-" + MobileModelBase.JQueryMobileNamespace + "role", "childLayout");
				child.MergeAttributes((childList as ListViewChildLayoutModel).ToHtmlAttributes());
				RenderChild(childList.ChildLayout, child);
				RenderTemplates(childList, child);
				li.InnerHtml = child.ToString(TagRenderMode.Normal);
				tag.InnerHtml = li.ToString(TagRenderMode.Normal);
			}
		}

		private void AddEvents(IListViewModel list)
		{
			string key = list is IListViewChildLayoutModel ? (list as IListViewChildLayoutModel).Key : string.Empty;
			Hashtable events = new Hashtable();
			if ((list as MobileModelWidgetBase).FixedClientEvents != null && (list as MobileModelWidgetBase).FixedClientEvents.Keys.Count > 0)
				events.Add("", (list as MobileModelWidgetBase).FixedClientEvents);
			foreach (ListViewFeature feature in list.Features)
			{
				if (feature.FixedClientEvents != null && feature.FixedClientEvents.Keys.Count > 0)
					events.Add(feature.Name, feature.FixedClientEvents);
			}
			if (events.Count > 0)
				_clientEvents.Add(key, events);
		}

		private void RenderTemplates(IListViewModel list, TagBuilder ul)
		{
			string key = "";
			if (list is IListViewChildLayoutModel)
				key = (list as IListViewChildLayoutModel).Key;
			string ulselector = "$('#" + this.List.ID + "')";
			if (!string.IsNullOrEmpty(key))
				ulselector += ".find(\":jqmData(key='" + key + "')\")";
			else
				ulselector += ".children().eq(0)";
			List<Pair> templateSelectorsForLevel = new List<Pair>();
			if (!string.IsNullOrEmpty(list.ItemTemplate) || !string.IsNullOrEmpty(list.ItemTemplateContainerSelector))
			{
				Pair pair;
				if (!string.IsNullOrEmpty(list.ItemTemplate))
				{
					TagBuilder li = new TagBuilder("li");
					li.MergeAttribute("style", "display:none;");
					li.MergeAttribute("data-" + MobileModelBase.JQueryMobileNamespace + "role", "itemTemplate");
					li.InnerHtml = list.ItemTemplate;
					ul.InnerHtml += li.ToString(TagRenderMode.Normal);
					string selector = ulselector;
					selector += ".find(\":jqmData(role='itemTemplate')\")";
					pair = new Pair(selector, "itemTemplate");
				}
				else
				{
					pair = new Pair("$('" + list.ItemTemplateContainerSelector + "')", "itemTemplate");
				}
				templateSelectorsForLevel.Add(pair);
			}
			if (!string.IsNullOrEmpty(list.ItemDetailsTemplate) || !string.IsNullOrEmpty(list.ItemDetailsTemplateContainerSelector))
			{
				Pair pair;
				if (!string.IsNullOrEmpty(list.ItemDetailsTemplate))
				{
					TagBuilder li = new TagBuilder("li");
					li.MergeAttribute("style", "display:none;");
					li.MergeAttribute("data-" + MobileModelBase.JQueryMobileNamespace + "role", "detailsTemplate");
					li.InnerHtml = list.ItemDetailsTemplate;
					ul.InnerHtml += li.ToString(TagRenderMode.Normal);
					string selector = ulselector;
					selector += ".find(\":jqmData(role='detailsTemplate')\")";
					pair = new Pair(selector, "itemDetailsTemplate");
				}
				else
				{
					pair = new Pair("$('" + list.ItemDetailsTemplateContainerSelector + "')", "itemDetailsTemplate");
				}
				templateSelectorsForLevel.Add(pair);
			}
			foreach (ListViewFeature feature in list.Features)
			{
				if (feature is ITemplateFeature)
				{
					object selectorInfo = ((ITemplateFeature)feature).RenderTemplates(ul, ulselector);
					if (selectorInfo != null)
					{
						Pair pair = selectorInfo as Pair;
						templateSelectorsForLevel.Add(pair);
					}
				}
			}
			if (templateSelectorsForLevel.Count > 0)
				_templateSelectors.Add(key, templateSelectorsForLevel);
		}

		/// <summary>
		/// This is called after the the element has been added to string builder
		/// </summary>
		protected override void AfterRenderedElement(StringBuilder builder)
		{
			base.AfterRenderedElement(builder);
			if (((ListViewModel)this.Model).DataView != null)
			{
				JavaScriptSerializer serializer = new JavaScriptSerializer() { MaxJsonLength = Int32.MaxValue, RecursionLimit = 100 };
				builder.Append("\r\n");
				builder.Append("<script type=\"text/javascript\">");
				builder.Append("var " + this.Model.ID + "_data = ");
				builder.Append(serializer.Serialize(((ListViewModel)this.Model).DataView.Data));
				builder.Append(";");
				builder.Append("</script>");
			}
			/* DAY 7-30-12 117984- Item templates with jquery mobile widgets get double enhanced */
			if (_templateSelectors.Count > 0)
			{
				builder.Append("\r\n");
				builder.Append("<script type=\"text/javascript\">");
				foreach (DictionaryEntry templatesForKey in this._templateSelectors)
				{
					string key = templatesForKey.Key as string;
					List<Pair> templates = templatesForKey.Value as List<Pair>;
					string ulSelector = "";
					if (!string.IsNullOrEmpty(key))
						ulSelector = ".find(\":jqmData(key='" + key + "')\")";
					foreach (Pair pair in templates)
					{
						string selector = pair.First as string;
						string templateRole = pair.Second as string;
						builder.Append("\r\nif( $(" + selector + ").html()) {");
						builder.Append("\r\n\t$('#" + this.List.ID + "')" + ulSelector + ".jqmData('" + templateRole + "', $(" + selector + ").html());");
						builder.Append("\r\n\t" + selector + ".remove();");
						builder.Append("}");
					}
				}
				builder.Append("</script>");
			}

			if (_clientEvents.Count > 0)
			{
				builder.Append("\r\n");
				builder.Append("<script type='text/javascript'>\r\n");
				builder.Append("$(document).bind('_igListViewHtmlEvents', function (evnt, args) {\r\n");
				builder.Append("\tif (args.element && args.element[0] && args.element[0].id === '" + this.List.ID + "') {\r\n");
				builder.Append("\t\tvar options = args.options, features = options.features, key = options.key;\r\n");
				foreach (DictionaryEntry layoutEvents in _clientEvents)
				{
					string layoutKey = layoutEvents.Key as string;
					if (string.IsNullOrEmpty(layoutKey))
						builder.Append("\t\tif (!key) {\r\n");
					else
						builder.Append("\t\tif (key === '" + layoutKey + "') {\r\n");
					Hashtable layoutFeatures = layoutEvents.Value as Hashtable;
					foreach (DictionaryEntry perFeature in layoutFeatures)
					{
						string featureName = perFeature.Key as string;
						Dictionary<string, string> actualEvents = perFeature.Value as Dictionary<string, string>;
						if (string.IsNullOrEmpty(featureName))
						{
							builder.Append("\t\t\t$.extend(args.options, {");
							foreach (KeyValuePair<string, string> kvp in actualEvents)
							{
								builder.Append(kvp.Key + ":" + kvp.Value + ",");
							}
							builder.Append("});\r\n");
						}
						else
						{
							builder.Append("\t\t\tvar " + featureName + "_feature;\r\n");
							builder.Append("\t\t\tfor (var x = 0; features && x < features.length; ++x) {\r\n");
							builder.Append("\t\t\t\tif (features[x].name === '" + featureName + "') {\r\n");
							builder.Append("\t\t\t\t\t" + featureName + "_feature = features[x]; break;\r\n");
							builder.Append("\t\t\t\t}\r\n");
							builder.Append("\t\t\t}\r\n");
							builder.Append("\t\t\tif (" + featureName + "_feature) {\r\n");
							builder.Append("\t\t\t\t$.extend(" + featureName + "_feature, {");
							foreach (KeyValuePair<string, string> kvp in actualEvents)
							{
								builder.Append(kvp.Key + ":" + kvp.Value + ",");
							}
							builder.Append("});\r\n");
							builder.Append("\t\t\t}\r\n");
						}
					}
					builder.Append("\t\t}\r\n");
				}
				builder.Append("\t}\r\n");
				builder.Append("});\r\n");

				/*builder.Append("$(document).bind('_igRatingOptions', function (evnt, args) {\r\n");
				builder.Append("\t\t$.extend(args.options, {");
				foreach (KeyValuePair<string, string> kvp in this._rating.FixedClientEvents)
				{
					builder.Append(kvp.Key + ":" + kvp.Value + ",");
				}
				builder.Append("});\r\n");
				builder.Append("\t}\r\n");
				builder.Append("});\r\n");*/

				builder.Append("</script>\r\n");
			}
		}

		#endregion

	}
    #endregion
}
