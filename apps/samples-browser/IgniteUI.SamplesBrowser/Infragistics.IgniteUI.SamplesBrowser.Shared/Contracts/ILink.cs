using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts
{
    public interface ILink
    {
        string LinkText { get; }
        string Url { get; }
    }
}
