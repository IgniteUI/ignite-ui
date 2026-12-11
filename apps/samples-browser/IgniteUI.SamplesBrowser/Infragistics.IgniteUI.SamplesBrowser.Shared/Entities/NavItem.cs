using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using System;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class NavItem : ITableOfContentsEntity
    {
        public string Text { get; set; }
        public string Url { get; private set; }
        public string ImageUrl { get; private set; }
        public string ImageAltText { get; private set; }
        public bool IsFullPostback { get; set; }

        public NavItem(string text, string url)
        {
            this.Text = text;
            this.Url = url;
        }

        public NavItem(string text, string url, string imageUrl)
        {
            this.Text = text;
            this.Url = url;
            this.ImageUrl = imageUrl;
            this.ImageAltText = text;
        }
    }
}