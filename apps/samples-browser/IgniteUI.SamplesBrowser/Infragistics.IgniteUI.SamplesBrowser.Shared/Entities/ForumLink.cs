using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class ForumLink : ILink
    {
        public int ControlForumID { get; private set; }
        public string LinkText { get; private set; }
        public string Url { get; private set; }

        public void  GenerateUrl(IResourceStrings resources)
        {
            Url = string.Format(resources.ForumUrlFormat, this.ControlForumID.ToString());
        }

        public ForumLink(int id, string text)
        {
            this.ControlForumID = id;
            this.LinkText = text;
        }
    }
}
