using LinqToTwitter;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
    public class TweeterModel
    {
        public int TotalRecordsCount { get; set; }
        public IQueryable<Status> Records { get; set; }
    }
}