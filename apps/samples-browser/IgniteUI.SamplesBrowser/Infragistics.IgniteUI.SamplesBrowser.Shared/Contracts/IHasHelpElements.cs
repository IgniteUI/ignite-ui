using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface IHasHelpElements
    {
        IEnumerable<IHelpElement> ChildHelpElements { get; }
        void AddChildHelpElement(IHelpElement helpElement);
    }
}