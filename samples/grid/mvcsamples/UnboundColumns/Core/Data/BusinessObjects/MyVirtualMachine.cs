using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyVirtualMachine
    {
        public string VirtualMachineId
        {
            get;
            set;
        }
        public int DeveloperId
        {
            get;
            set;
        }
        public string OperatingSystem
        {
            get;
            set;
        }
        public long? DelegatedSpace
        {
            get;
            set;
        }
        public DateTime? ExpirationDate
        {
            get;
            set;
        }

        public MyVirtualMachine()
        {
        }
    }
}