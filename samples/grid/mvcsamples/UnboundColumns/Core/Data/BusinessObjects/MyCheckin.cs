using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyCheckin
    {
        public int CheckinId
        {
            get;
            set;
        }
        public int TaskId
        {
            get;
            set;
        }
        public DateTime CheckinDate
        {
            get;
            set;
        }

        public IEnumerable<MyFile> Files
        {
            get;
            set;
        }

        public MyCheckin()
        {
        }
    }
}