using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
	public class StockData
	{
		public string ID { get; set; }
		public string CompanyName { get; set; }
		public double Price { get; set; }
		public double Change { get; set; }
		public decimal Volume { get; set; }
		public List<StockData> ValueChangesList { get; set; }
	}
}