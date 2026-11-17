using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface ITableOfContentsParent : ITableOfContentsEntity
    {
        IEnumerable<ITableOfContentsEntity> TableOfContents { get; }
    }
}
