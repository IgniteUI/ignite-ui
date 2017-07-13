using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Xml;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class TableOfContentsRepository : XmlRepositoryBase
    {

        private IEnumerable<ITableOfContentsEntity> ParseComponentsToc()
        {            
            var toc = GetElement(XmlSchema.Elements.Toc);
            return ParseTocXmlElements(toc.Elements());
        }

        private IEnumerable<ITableOfContentsEntity> ParseTocXmlElements(IEnumerable<XElement> xElements)
        {
            var list = new List<ITableOfContentsEntity>();

            if (xElements.Count() > 0)
            {
                ITableOfContentsEntity tocEntity;

                foreach (var element in xElements)
                {
                    tocEntity = ParseTocEntity(element);
                    list.Add(tocEntity);
                }
            }

            return list;
        }

        private ITableOfContentsEntity ParseTocEntity(XElement element)
        {
            ITableOfContentsEntity tocEntity = null;
            TableOfContentsGroup tocGroup = null;

            if (element.Name.LocalName == XmlSchema.Elements.ControlGroup)
                tocEntity = ParseControlGroup(element);

            if (element.Name.LocalName == XmlSchema.Elements.TocGroup)
            {
                tocGroup = ParseTocGroup(element) as TableOfContentsGroup;

                if (tocGroup != null)
                {
                    tocGroup.TableOfContents = ParseTocXmlElements(element.Elements());
                }

                tocEntity = tocGroup;
            }

            if (element.Name.LocalName == XmlSchema.Elements.Link)
                tocEntity = ParseLink(element);

            if (element.Name.LocalName == XmlSchema.Elements.PageContentBlock)
                tocEntity = ParsePageContentBlock(element);

            return tocEntity;
        }

        private ITableOfContentsEntity ParsePageContentBlock(XElement element)
        {
            string content = GetElementValue(XmlSchema.Elements.PageContentBlock);
            TableOfContentsPageContentBlock contentBlock = new TableOfContentsPageContentBlock();
            contentBlock.Content = content;
            return contentBlock;
        }

        private ITableOfContentsEntity ParseLink(XElement element)
        {
            string id = ParseIdValue(element);
            XElement linkElement = GetLocalizedXElementById(XmlSchema.Elements.Link, id);
            string text = ParseAttributeValue(XmlSchema.Attributes.Text, linkElement);
            string url = ParseAttributeValue(XmlSchema.Attributes.LinkUrl, linkElement);
            NavItem navItem = new NavItem(text, url);
            return navItem;
        }

        private ITableOfContentsEntity ParseTocGroup(XElement element)
        {
            string id = ParseIdValue(element);
            XElement tocGroupXElement = GetLocalizedXElementById(XmlSchema.Elements.TocGroup, id);
            string text = GetElementValue(tocGroupXElement, XmlSchema.Elements.TocGroup);

            TableOfContentsGroup tocGroup = new TableOfContentsGroup();
            tocGroup.Name = text;

            if (tocGroupXElement.Elements().Count() > 0)
            {
                tocGroup.TableOfContents = ParseTocXmlElements(tocGroupXElement.Elements());
            }

            return tocGroup;
        }

        private ITableOfContentsEntity ParseControlGroup(XElement element)
        {
            string id;
            string text, name, url;
            ControlGroup controlGroup;
            HighlightStatusValue status;
            id = ParseIdValue(element);

            text = GetLocalizedContentValueById(XmlSchema.Elements.ControlGroup, id);
            name = GetLocalizedContentValueById(XmlSchema.Elements.ControlGroup, id, this.FileSystem.Config.DefaultCulture);
            name = "igsb-" + name.Replace(" ", "-").ToLower();
            url = ParseAttributeValue(XmlSchema.Attributes.LinkUrl, element);
            status = ParseAttributeValue(XmlSchema.Attributes.Status, element) == "New" ? HighlightStatusValue.New : HighlightStatusValue.None;

            controlGroup = new ControlGroup(text, name, url, status);

            foreach (var controlElement in element.Elements())
            {
                controlGroup.AddControlPathID(controlElement.Value);
            }

            return controlGroup;
        }

        private string ParseIdValue(XElement element)
        {
            return ParseAttributeValue(XmlSchema.Attributes.ID, element);
        }

        private string ParseAttributeValue(string attributeName, XElement element)
        {
            XAttribute attr;
            string val;

            attr = element.Attribute(attributeName);
            if (attr != null)
                val = attr.Value;
            else
                throw new Exception(ExceptionText.IndexMetadataTocExceptionString);

            return val;
        }

        public readonly IFileSystem FileSystem;
        public readonly IResourceStrings Resources;

        public IEnumerable<ITableOfContentsEntity> TableOfContents { get; private set; }

        public TableOfContentsRepository(IResourceStrings resources, IFileSystem fileHelper)
            : base(fileHelper.IndexMetadataFile, resources.Culture)
        {
            FileSystem = fileHelper;
            Resources = resources;
        }
        bool _excludeAspNetMvcRunTime = false;
        public bool ExcludeAspNetMvcRunTime
        {
            get { return this._excludeAspNetMvcRunTime; }
        }
        public TableOfContentsRepository(IResourceStrings resources, IFileSystem fileHelper, bool excludeAspNetMvcRunTime)
            : base(fileHelper.IndexMetadataFile, resources.Culture)
        {
            FileSystem = fileHelper;
            Resources = resources;
            this._excludeAspNetMvcRunTime = excludeAspNetMvcRunTime;
        }
        
        public MasterTableOfContents GetMasterTableOfContents()
        {
            this.Initialize();
            if (!this.IsValid)
                return null;

            return new MasterTableOfContents(ParseComponentsToc(), this.Resources, this._excludeAspNetMvcRunTime);            
        }
    }
}