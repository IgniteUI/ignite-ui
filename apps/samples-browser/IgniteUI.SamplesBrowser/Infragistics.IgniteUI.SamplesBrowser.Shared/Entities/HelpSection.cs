using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpSection : IHelpElement, IHasTitle, IHasHelpElements
    {
        private List<IHelpElement> _children;

        public bool HasTitle { get { return !string.IsNullOrEmpty(Title); } }
        public string Title { get; set; }
        public IEnumerable<IHelpElement> ChildHelpElements { get { return _children; } }

        public void AddChildHelpElement(IHelpElement helpElement)
        {
            _children.Add(helpElement);
        }

        public HelpSection()
        {
            _children = new List<IHelpElement>();
        }
    }
}