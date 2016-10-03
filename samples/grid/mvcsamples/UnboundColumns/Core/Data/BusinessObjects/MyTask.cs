using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyTask
    {
        public int TaskId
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
        public int? ParentTaskId
        {
            get;
            set;
        }
        public bool IsCompleted
        {
            get;
            set;
        }

        public IEnumerable<MyCheckin> Checkins
        {
            get;
            set;
        }

        public MyTask()
        {
        }
    }
}