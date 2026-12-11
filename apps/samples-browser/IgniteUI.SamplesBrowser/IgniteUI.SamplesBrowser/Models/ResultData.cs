using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;

namespace IgniteUI.SamplesBrowser.Models
{
	class ResultData
	{
		public IQueryable Records { get; set; }
		public int? TotalRecordsCount { get; set; }
	}
}
