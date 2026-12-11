using IgniteUI.SamplesBrowser.Models.Repositories;
using System.Collections.Generic;
using System;

namespace IgniteUI.SamplesBrowser.Models
{
    public class FileExplorer
    {
        public string ID { get; set; }
        public string Name { get; set; }
        public DateTime DateModified { get; set; }
        public string Type { get; set; }
        public int Size { get; set; }
        public List<FileExplorer> Files { get; set; }
    }
}