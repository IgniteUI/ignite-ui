using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    public class TableOfContentsGroup: ITableOfContentsParent
    {
        public string Name;
        private List<ITableOfContentsEntity> _tableOfContents;

        public IEnumerable<ITableOfContentsEntity> TableOfContents
        {
            get { return _tableOfContents; }
            set { _tableOfContents = value.ToList(); }
        }
    }
}
