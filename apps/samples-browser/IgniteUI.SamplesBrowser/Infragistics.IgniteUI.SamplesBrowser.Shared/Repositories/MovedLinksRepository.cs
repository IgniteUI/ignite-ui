using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Util;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Xml.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
	public class MovedLinksRepository : XmlRepositoryBase
	{

		public readonly IFileSystem FileSystem;

		public MovedLinksRepository(string culture, IFileSystem fileHelper)
			: base(fileHelper.MovedLinksMetadataFile, culture)
        {
            FileSystem = fileHelper;
        }
		public List<MovedLink> GetLinks()
		{
			this.Initialize();
			if (!this.IsValid)
				return null;
			List<MovedLink> links = new List<MovedLink>();
			var xmlElems = this.GetElements(this.Xml.Root, "Link");
			foreach (System.Xml.Linq.XElement elem in xmlElems)
			{
				MovedLink link = new MovedLink();
				link.OldUrl =  this.ParseAttributeValue("OldUrl", elem);
				link.IsHelpLink = bool.Parse(this.ParseAttributeValue("IsHelpLink", elem));
				link.NewUrl = this.ParseAttributeValue("NewUrl", elem);
				if (link.IsHelpLink) {
					link.NewUrl = this.Culture != "JA" ? "https://www.igniteui.com/" + link.NewUrl : "https://jp.igniteui.com/" + link.NewUrl;
				}
				links.Add(link);
			}
			return links;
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


	}
}
