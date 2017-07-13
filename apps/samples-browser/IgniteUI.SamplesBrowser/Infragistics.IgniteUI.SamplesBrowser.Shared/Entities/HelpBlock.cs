using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class HelpBlock: IHelpElement, IHasTitle, IHasHelpElements
    {
        private List<IHelpElement> _children;

        public string Title { get; set; }

        public bool HasTitle
        {
            get { return !string.IsNullOrEmpty(Title); }
        }

        public IEnumerable<IHelpElement> ChildHelpElements
        {
            get { return _children; }
        }

        public void AddChildHelpElement(IHelpElement helpElement)
        {
            _children.Add(helpElement);
        }

        public HelpBlock()
        {
            _children = new List<IHelpElement>();
        }
    }
}