using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using System;
using System.Text;
using System.Linq;
using System.Collections.Generic;
using System.Diagnostics;
using Microsoft.AspNetCore.Html;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Rendering;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.HtmlHelperExtensions
{
    public static class IndexControlListExtension
    {
        private const string _controlGroupFormat = "<li class=\"GroupHeader\"><a href=\"{2}\">{1}</a></li>";
        private const string _controlFormat = "<li><a href=\"{0}\" class=\"controlItem  controlItemWidth\">{1}</a></li>";
        private const int MAX_GROUP_ITEMS = 10;

        // Per-thread, so that concurrent requests do not share the rendering state.
        [ThreadStatic] private static List<HighlightStatusValue> Legend;
        [ThreadStatic] private static IHtmlHelper Html;
        [ThreadStatic] private static IResourceStrings Resources;
        [ThreadStatic] private static IUrlHelper Url;

        [ThreadStatic] private static int liCount;

        public static IHtmlContent IndexControlList(this IHtmlHelper helper, IEnumerable<ControlGroup> controlGroups, IUrlHelper urlHelper, IResourceStrings resources)
        {
            Legend = new List<HighlightStatusValue>();
            Resources = resources;
            Html = helper;
            Url = urlHelper;

            StringBuilder sb = new StringBuilder();
            sb.Append(RenderTableOfContentsChildren(controlGroups));
            if (liCount > 0)
            {
                sb.AppendLine("</div>");
            }
            liCount = 0;

            return new HtmlString(sb.ToString());
        }

        private static string RenderTableOfContentsChildren(IEnumerable<ITableOfContentsEntity> tocEntities)
        {
            StringBuilder sb = new StringBuilder();

            if (tocEntities != null && tocEntities.Count() > 0)
            {   
                foreach (ITableOfContentsEntity tocEntity in tocEntities)
                {
                    if (liCount == 0)
                    {
                        sb.AppendLine("<div class=\"one-fourth column-block clearfix align-left\"><ul class=\"list-type-none\">");
                    }
                    liCount++;
                    sb.Append(RenderTableOfContentsEntity(tocEntity));
                    if (liCount >= MAX_GROUP_ITEMS && (tocEntity.GetType() == typeof(ControlGroup)))
                    {
                        sb.AppendLine("</ul></div>");
                        liCount = 0;
                    }
                }
            }

            return sb.ToString();
        }

        private static string RenderTableOfContentsEntity(ITableOfContentsEntity tocEntity)
        {
            string content = "";
            Type tocType = tocEntity.GetType();

            if (tocType == typeof(ControlGroup))
            {
                var item = tocEntity as ControlGroup;
                content = RenderTableOfContentsType(item);
            }

            if (tocType == typeof(Control))
            {
                var item = tocEntity as Control;
                content = RenderTableOfContentsType(item);
            }

            return content;
        }

        private static string RenderTableOfContentsType(Control control)
        {
            string content = "";

            content = string.Format(_controlFormat, Url.Content(control.OverviewUrl), control.Name);

            return content;
        }

        private static string RenderTableOfContentsType(ControlGroup controlGroup)
        {
           // int i = 0;
            int controlCount = controlGroup.Controls.Count();
            List<Control> controlSubGroup1 = new List<Control>();
            List<Control> controlSubGroup2 = new List<Control>();

            StringBuilder sb = new StringBuilder();

            // Render ControlGroupHTML
            
            sb.AppendFormat(_controlGroupFormat, controlGroup.CssClass, controlGroup.Title, Url.Content(controlGroup.LinkUrl));
            
            
            sb.Append(RenderTableOfContentsChildren(controlGroup.Controls));
                        
            return sb.ToString();
        }
    }
}
