using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class ContentPageRepository : XmlRepositoryBase
    {

        public readonly IFileSystem FileSystem;

        public ContentPageRepository(IAppUrlHelper urlHelper, IFileSystem fileHelper, string controlPath)
            : base(urlHelper.Resources.Culture)
        {
            this.FileSystem = fileHelper;
            base.Initialize(controlPath);
        }
        public HelpHtmlContent GetContent()
        {
            if (!this.IsValid)
                return null;
            HelpHtmlContent content = new HelpHtmlContent();
            content.Content = GetElementValue(XmlSchema.Elements.Description);

            return content;
        }

        public string GetTitle()
        {
            if (!this.IsValid)
                return null;
            return GetElementValue(XmlSchema.Elements.Title);
        }
    }
}