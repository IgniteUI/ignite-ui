using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Enums;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using Infragistics.IgniteUI.SamplesBrowser.Shared.ViewModels;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Caching;
using System.Text.RegularExpressions;
using System.Web;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class HelpContentRepository : XmlRepositoryBase
    {
        private HelpContent _helpContent;
        private bool _isLocalInstall;

        private void ParseStructure(IHelpElement helpElement, XElement xElement)
        {
            string elementType;
            IHasHelpElements parentElement;

            foreach (var childElement in xElement.Elements())
            {
                elementType = childElement.Name.LocalName;
                IHelpElement childHelpElement = null;

                if (elementType == XmlSchema.Elements.Section)
                    childHelpElement = CreateHelpSection(childElement);
                if (elementType == XmlSchema.Elements.Block)
                    childHelpElement = CreateHelpBlock(childElement);
                if (elementType == XmlSchema.Elements.Paragraph)
                    childHelpElement = CreateHelpParagraph(childElement);
                if (elementType == XmlSchema.Elements.CodeExample)
                    childHelpElement = CreateHelpCodeExample(childElement);
				if (elementType == XmlSchema.Elements.TabbedCodeSample)
					childHelpElement = CreateHelpTabbedCodeSample(childElement);
                if (elementType == XmlSchema.Elements.HtmlContent)
                    childHelpElement = CreateHelpHtmlContent(childElement);
                if (elementType == XmlSchema.Elements.CodeSnippet)
                    childHelpElement = CreateHelpCodeSnippet(childElement);

                if (childHelpElement != null)
                {
                    ParseStructure(childHelpElement, childElement);
                    parentElement = helpElement as IHasHelpElements;
                    if (parentElement != null)
                        parentElement.AddChildHelpElement(childHelpElement);
                }
            }
        }

		private HelpTabbedCodeSample CreateHelpTabbedCodeSample(XElement xmlElement)
		{
			SourceCodeParsingOptions sourceOptions = new SourceCodeParsingOptions();
			sourceOptions.ParseRunningSample = true;
			sourceOptions.IsLocalInstall = this._isLocalInstall;

			HelpTabbedCodeSample codeSample = new HelpTabbedCodeSample();
			string samplePathID = this.GetElementAttributeValue(xmlElement, XmlSchema.Elements.TabbedCodeSample, XmlSchema.Attributes.SamplePathID);
			string controlPathID = this.GetElementAttributeValue(xmlElement, XmlSchema.Elements.TabbedCodeSample, XmlSchema.Attributes.ControlPathID);


			Control control = this.ControlRepository.GetControl(controlPathID);
			Sample sample = this.SampleRepository.GetSample(samplePathID, control);
			SampleViewModel sampleViewModel = ViewModelFactory.CreateSampleViewModel(this.Url, this.TableOfContentsRepository, this.ControlRepository,
				this.SampleRepository, sample, this.SampleSourceCodeRepository, this.MemoryCache, sourceOptions, this.ApplicationSampleRepository);
			this._helpContent.AddSample(sample);
			sampleViewModel.ShowMobileSampleUI = false;
			sampleViewModel.Sample.Code.JsFiddleSettings = new JsFiddleSettings(false);
			codeSample.SampleViewModel = sampleViewModel;

			if (codeSample.SampleViewModel.Sample.Code.HasRunningSampleHead && codeSample.SampleViewModel.Sample.Code.HasRunningSampleBody)
				this._helpContent.AddHeadSourceCode(codeSample.SampleViewModel.Sample.Code.RunningSampleHead);

			codeSample.CodeSnippet = GetCodeSnippet(sampleViewModel.Sample.Code.RunningSampleBody);

			return codeSample;

		}

		private string GetCodeSnippet(string code)
		{
			code = code.Split(new string[] { "/*start-snippet*/" }, StringSplitOptions.None)[1];
			code = code.Split(new string[] { "/*end-snippet*/" }, StringSplitOptions.None)[0];
			return code;
		}

        private HelpCodeExample CreateHelpCodeExample(XElement xmlElement)
        {
            SourceCodeParsingOptions sourceOptions = new SourceCodeParsingOptions();
            sourceOptions.ParseRunningSample = XmlElementExists(xmlElement, XmlSchema.Elements.RunningSample);
            sourceOptions.ParseSeparatedCode = XmlElementExists(xmlElement, XmlSchema.Elements.TabbedCode);
            sourceOptions.IsLocalInstall = this._isLocalInstall;

            HelpCodeExample codeExample = new HelpCodeExample();
            string samplePathID = this.GetElementAttributeValue(xmlElement, XmlSchema.Elements.CodeExample, XmlSchema.Attributes.SamplePathID);
            string controlPathID = this.GetElementAttributeValue(xmlElement, XmlSchema.Elements.CodeExample, XmlSchema.Attributes.ControlPathID);
            codeExample.Description = GetCodeExampleDescription(xmlElement);

            Control control = this.ControlRepository.GetControl(controlPathID);
            Sample sample = this.SampleRepository.GetSample(samplePathID, control);
            SampleViewModel sampleViewModel = ViewModelFactory.CreateSampleViewModel(this.Url, this.TableOfContentsRepository, this.ControlRepository,
                this.SampleRepository, sample, this.SampleSourceCodeRepository, this.MemoryCache, sourceOptions, this.ApplicationSampleRepository);
            this._helpContent.AddSample(sample);
            sampleViewModel.ShowMobileSampleUI = false;
            sampleViewModel.Sample.Code.JsFiddleSettings = new JsFiddleSettings(false);
            codeExample.SampleViewModel = sampleViewModel;

            if (codeExample.SampleViewModel.Sample.Code.HasRunningSampleHead && codeExample.SampleViewModel.Sample.Code.HasRunningSampleBody)
                this._helpContent.AddHeadSourceCode(codeExample.SampleViewModel.Sample.Code.RunningSampleHead);
            return codeExample;
        }

        private HelpParagraph CreateHelpParagraph(XElement xmlElement)
        {
            HelpParagraph helpParagraph = new HelpParagraph();
            helpParagraph.Content = GetContentByID(xmlElement, XmlSchema.Elements.Paragraph).Trim();
            return helpParagraph;
        }

		private IHelpElement CreateHelpCodeSnippet(XElement xmlElement)
        {
            CodeFormatter formatter = new CodeFormatter(this.Files.Config);
            HelpCodeSnippet codeSnippet = new HelpCodeSnippet();
            string content = GetElementValue(xmlElement, XmlSchema.Elements.CodeSnippet).Trim();
            if (!string.IsNullOrEmpty(content))
            {
                codeSnippet.Content = formatter.ReplaceDependenciessWithCdn(content);
            }
            return codeSnippet;
        }

        private HelpHtmlContent CreateHelpHtmlContent(XElement xmlElement)
        {
            HelpHtmlContent htmlContent = new HelpHtmlContent();
            htmlContent.Content = GetContentByID(xmlElement, XmlSchema.Elements.HtmlContent);
            return htmlContent;
        }

        private string GetContentByID(XElement xmlElement, string elementName)
        {
            string id = GetElementAttributeValue(xmlElement, elementName, XmlSchema.Attributes.ContentID);
            string content = null;
            if (!string.IsNullOrEmpty(id))
            {
                content = GetLocalizedContentValueById(XmlSchema.Elements.Content, id);
                if (!this._isLocalInstall)
                {
                    content = this.Url.ReplaceRelativeUrls(content.Trim());
                }
            }
            return content;
        }

        private HelpBlock CreateHelpBlock(XElement xmlElement)
        {
            HelpBlock helpBlock = new HelpBlock();
            helpBlock.Title = GetTitleByID(xmlElement, XmlSchema.Elements.Block);
            return helpBlock;
        }

        private HelpSection CreateHelpSection(XElement xmlElement)
        {
            HelpSection helpSection = new HelpSection();
            helpSection.Title = GetTitleByID(xmlElement, XmlSchema.Elements.Section);
            return helpSection;
        }

        private string GetTitleByID(XElement xmlElement, string elementName)
        {
            string id = GetElementAttributeValue(xmlElement, elementName, XmlSchema.Attributes.TitleID);
            return id != null ? GetLocalizedContentValueById(XmlSchema.Elements.Content, id) : null;
        }

        private string GetCodeExampleDescription(XElement xmlElement)
        {
            string desc = null;

            if (XmlElementExists(xmlElement, XmlSchema.Elements.Description))
            {
                string id = GetElementAttributeValue(xmlElement, XmlSchema.Elements.Description, XmlSchema.Attributes.ContentID);
                if (!string.IsNullOrEmpty(id))
                {
                    desc = GetContentByID(xmlElement, XmlSchema.Elements.Description);
                }
            }
            return desc;
        }

        private Expansion GetExpansion(XElement xmlElement)
        {
            var expansion = Expansion.None;

            var xmlVal = GetElementAttributeValue(xmlElement, XmlSchema.Elements.FullCode, XmlSchema.Attributes.Collapsible);

            if (xmlVal != null)
                xmlVal = xmlVal.ToUpper();

            if (xmlVal == XmlSchema.Values.Expansion.Expanded.ToUpper())
                expansion = Expansion.Expanded;

            if (xmlVal == XmlSchema.Values.Expansion.Collapsed.ToUpper())
                expansion = Expansion.Collapsed;

            return expansion;
        }

        private bool XmlElementExists(XElement xmlElement, string elementName)
        {
            var element = GetElement(xmlElement, elementName);

            return (element != null);
        }
        
        public IFileSystem Files { get; private set; }
        public IAppUrlHelper Url { get; private set; }
        public ControlRepository ControlRepository { get; private set; }
        public SampleRepository SampleRepository { get; private set; }
        public SampleSourceCodeRepository SampleSourceCodeRepository { get; private set; }
        public TableOfContentsRepository TableOfContentsRepository { get; private set; }
        public MemoryCache MemoryCache { get; private set; }
        public ApplicationSampleRepository ApplicationSampleRepository { get; private set; }

        public HelpContent Get(string filePath)
        {
            this.Initialize(filePath);
            if (!this.IsValid)
                return null;

            var help = GetElement(XmlSchema.Elements.HelpContent);
            _helpContent = new HelpContent();
            _helpContent.Title = GetTitleByID(help, XmlSchema.Elements.HelpContent);
            var xml = GetElement(help, XmlSchema.Elements.Structure);
            this.ParseStructure(_helpContent, xml);
            return _helpContent;
        }

        public HelpContentRepository(IAppUrlHelper urlHelper, ControlRepository controlRepository, SampleRepository sampleRepository, 
            SampleSourceCodeRepository codeRepository, TableOfContentsRepository tableOfContentsRepository, MemoryCache cache, ApplicationSampleRepository appSampleRepository, bool localInstall = false)
            : base(urlHelper.Resources.Culture) 
        {
            this._isLocalInstall = localInstall;
            this.Files = urlHelper.FileSystem;
            this.Url = urlHelper;
            this.ControlRepository = controlRepository;
            this.SampleRepository = sampleRepository;
            this.SampleSourceCodeRepository = codeRepository;
            this.TableOfContentsRepository = tableOfContentsRepository;
            this.MemoryCache = cache;
            this.ApplicationSampleRepository = appSampleRepository;
        }        
    }
}