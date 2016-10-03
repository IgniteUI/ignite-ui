using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyDeveloper
    {
        public int DeveloperId
        {
            get;
            set;
        }
        public int ProjectId
        {
            get;
            set;
        }
        public string Name
        {
            get;
            set;
        }
        public string Position
        {
            get;
            set;
        }
        public DateTime HireDate
        {
            get;
            set;
        }
        public decimal? Salary
        {
            get;
            set;
        }

        public IEnumerable<MyVirtualMachine> VirtualMachines
        {
            get;
            set;
        }

        public MyDeveloper()
        {
        }
    }
}