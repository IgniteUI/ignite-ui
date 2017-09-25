using System;
using Infragistics.Olap.Core.Data;
namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapMetadataTreeItem")]
#endif

    internal class MetadataTreeItem
    {
        public ICoreOlapElement Item { get; set; }
        public MetadataTreeItemType Type { get; set; }
        public string Caption { get; set; }
        public MetadataTreeItem[] Children { get; set; }

        internal void AddChild(MetadataTreeItem metaItem)
        {
            if (this.Children == null)
            {
                this.Children = new MetadataTreeItem[1];
                this.Children[0] = metaItem;
                return;
            }

            MetadataTreeItem[] children = new MetadataTreeItem[this.Children.Length + 1];
            Array.Copy(this.Children, 0, children, 0, this.Children.Length);
            children[this.Children.Length] = metaItem;

            this.Children = children;
        }
    }
}
