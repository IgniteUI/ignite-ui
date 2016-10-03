using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace MvcApplication_ColumnFixingIssue.Models
{
	public class CustomerFavs
	{
		public int ID { get; set; }
		public string Name { get; set; }
		public IEnumerable<CustomerFavs> Favs {get; set;}
	}
}