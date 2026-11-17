using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Threading.Tasks;

namespace IgniteUiScaffolder.Models
{
    public class GridConfiguration
    {
        public bool ColumnHiding { get; set; }
        public bool ColumnMoving { get; set; }
        public bool ColumnFixing { get; set; }
        public bool CellMerging { get; set; }
        public bool GroupBy { get; set; }

        public Updating Updating { get; set; }

        public Filtering Filtering { get; set; }
    }

    public class Updating
    {
        public bool Enabled { get; set; }
        public bool EnableAdd { get; set; }
        public bool EnableDelete { get; set; }
        
        public enum Mode {
            row, cell, rowEditTemplate
        };
    }

    public class Filtering
    {
        public bool Enabled { get; set; }
        
        public enum Mode {
            simple, advanced
        }
        public enum Type {
            local, remote
        }
    }

    public class Sorting
    {
        public bool Enabled { get; set; }
        
        public enum Mode {
            simple, advanced
        }
        public enum Type {
            local, remote
        }
    }

    public class Paging
    {
        public bool Enabled { get; set; }

        public int PageSize { get; set; }
    }

    public class Selection
    {
        public enum Mode {
            cell, row
        }

        public bool Enabled { get; set; }
        public bool MultipleSelection { get; set; }
    }
}
