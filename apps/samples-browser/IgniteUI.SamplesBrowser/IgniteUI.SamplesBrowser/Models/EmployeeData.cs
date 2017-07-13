using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
	public class EmployeeData
	{
		public int ID { get; set; }
		public string FirstName { get; set; }
		public string LastName { get; set; }
		public string Email { get; set; }
		public string Title { get; set; }
		public int ParentID { get; set; }
		public DateTime HireDate { get; set; }
		public IEnumerable <EmployeeData> Employees { get; set; }
		public Boolean matchFiltering { get; set; }
	}
}