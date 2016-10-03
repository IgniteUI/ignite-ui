using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyScrumMeeting
    {
        public int MeetingId
        {
            get;
            set;
        }
        public string Name
        {
            get;
            set;
        }
        public string Description
        {
            get;
            set;
        }
        public double? MaxDuration
        {
            get;
            set;
        }

        public MyScrumMeeting()
        {
        }
    }
}