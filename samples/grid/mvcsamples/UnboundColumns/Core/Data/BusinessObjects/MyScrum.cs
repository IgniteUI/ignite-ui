using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace Core.Data.BusinessObjects
{
    public class MyScrum
    {
        public int ProjectId
        {
            get;
            set;
        }
        public int MeetingId
        {
            get;
            set;
        }
        public DateTime OccurredOn
        {
            get;
            set;
        }
        public string ScrumMaster
        {
            get;
            set;
        }
        public string Notes
        {
            get;
            set;
        }
        public short? Priority
        {
            get;
            set;
        }
        public bool AreAllRequired
        {
            get;
            set;
        }

        public MyScrumMeeting ScrumMeetings
        {
            get;
            set;
        }

        public MyScrum()
        {
        }
    }
}