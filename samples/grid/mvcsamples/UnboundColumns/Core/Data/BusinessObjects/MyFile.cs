using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyFile
    {
        public int FileId
        {
            get;
            set;
        }
        public int CheckinId
        {
            get;
            set;
        }
        public string Name
        {
            get;
            set;
        }
        public long Size
        {
            get;
            set;
        }

        public MyFile()
        {
        }
    }
}