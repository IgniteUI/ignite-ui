using Infragistics.Web.Mvc;
using System;
using System.Collections.Generic;
using System.Dynamic;
using System.Linq;
using System.Reflection;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models
{
	public class PersonModel
	{
		public int ID { get; set; }
		public int Index { get; set; }
		public string GUID { get; set; }
		public bool IsActive { get; set; }
		public string Balance { get; set; }
		public string Picture { get; set; }
		public int Age { get; set; }
		public string EyeColor { get; set; }
		public string FirstName { get; set; }
		public string LastName { get; set; }
		public string Company { get; set; }
		public string Email { get; set; }
		public string Phone { get; set; }
		public string Address { get; set; }
		public string Position { get; set; }
		public bool Registered { get; set; }
		public int Latitude { get; set; }
		public int Longitude { get; set; }
		public string Tags { get; set; }
		public string Greeting { get; set; }

		public PersonModel() { }
		public PersonModel(
				int ID,
				int Index,
				string GUID,
				bool IsActive,
				string Balance,
				string Picture,
				int Age,
				string EyeColor,
				string FirstName,
				string LastName,
				string Company,
				string Email,
				string Phone,
				string Address,
				string Position,
				bool Registered,
				int Latitude,
				int Longitude,
				string Tags,
				string Greeting
			)
		{
			this.ID = ID;
			this.Index = Index;
			this.GUID = GUID;
			this.IsActive = IsActive;
			this.Balance = Balance;
			this.Picture = Picture;
			this.Age = Age;
			this.EyeColor = EyeColor;
			this.FirstName = FirstName;
			this.LastName = LastName;
			this.Company = Company;
			this.Email = Email;
			this.Phone = Phone;
			this.Address = Address;
			this.Position = Position;
			this.Registered = Registered;
			this.Latitude = Latitude;
			this.Longitude = Longitude;
			this.Tags = Tags;
			this.Greeting = Greeting;
		}

		public static List<PersonModel> GenerateList(int rowCount, int colsCount)
		{
			List<PersonModel> persons = new List<PersonModel>();
			string firstName, lastName, company;
			Random rand = new Random();
			
			string[] firstNames = { "John", "Peter", "Bob", "Alan", "Liz", "Mary", "Alison", "Megan", "Paul", "Thomas", "Martin", "George", "David", "Linda", "Jennifer", "Sarah" };
			string[] lastNames = { "Smith", "Johnson", "Brown", "Jones", "Miller", "Davis", "Wilson", "Taylor", "Clark", "Mitchel", "Robinson", "King", "Baker" };
			string[] companies = { "Infragistics", "Microsoft", "Apple", "Google" };
			string[] colors = { "green", "blue", "brown", "black" };
			string[] countries = { "USA", "Canada", "Great Britain", "Ireland" };
			string[] positions = { "Dev", "QA", "Project Manager", "CEO", "Manager" };
			string[] colNames = { "ID", "FirstName", "LastName", "Company", "Email", "Position", "Age", "Address", "Phone", "Picture", "IsActive", "Balance", "EyeColor", "Registered", "Latitude", "Longitude", "Tags", "Greeting", "GUID", "Index" };



			for (int i = 0; i < rowCount; i++)
			{
				firstName = firstNames[rand.Next(0, firstNames.Length - 1)];
				lastName = lastNames[rand.Next(0, lastNames.Length - 1)];
				company = companies[rand.Next(0, companies.Length - 1)];

				persons.Add(new PersonModel(
					ID: i + 1,
					Index: i,
					GUID: Guid.NewGuid().ToString(),
					IsActive: i % 2 == 0,
					Balance: i % 2 == 0 ? "Yes" : "No",
					Picture: string.Format("{0}{1}.jpg", firstName, lastName),
					Age: rand.Next(18, 60),
					EyeColor: colors[rand.Next(0, colors.Length - 1)],
					FirstName: firstName,
					LastName: lastName,
					Company: company,
					Email: string.Format("{0}{1}@{2}.com", firstName, lastName, company),
					Phone: string.Format("+{0}", i * 10000 + 12345),
					Address: countries[rand.Next(0, countries.Length - 1)],
					Position: positions[rand.Next(0, positions.Length - 1)],
					Registered: i % 2 == 0,
					Latitude: i * 1000,
					Longitude: i * 2000,
					Tags: string.Format("{0}{1}", firstName.Substring(0, 2), lastName.Substring(0, 2)),
					Greeting: string.Format("\"Hello, {0} {1}\"", firstName, lastName)
				));
			}
			return persons;
		}

		public static void AddProperty(ExpandoObject expando, string propertyName, object propertyValue)
		{
			var expandoDict = expando as IDictionary<string, object>;
			if (expandoDict.ContainsKey(propertyName))
				expandoDict[propertyName] = propertyValue;
			else
				expandoDict.Add(propertyName, propertyValue);
		}

		public static List<GridColumn> GetColumns(int count = 1)
		{
			List<GridColumn> columns = new List<GridColumn>();

			columns.Add(new GridColumn("ID", "ID", "number", "200px"));
			columns.Add(new GridColumn("First Name", "FirstName", "string", "200px"));
			columns.Add(new GridColumn("Last Name", "LastName", "string", "200px"));
			columns.Add(new GridColumn("Company", "Company", "string", "200px"));
			columns.Add(new GridColumn("Email", "Email", "string", "200px"));
			columns.Add(new GridColumn("Position", "Position", "string", "200px"));
			columns.Add(new GridColumn("Age", "Age", "number", "200px"));
			columns.Add(new GridColumn("Address", "Address", "string", "200px"));
			columns.Add(new GridColumn("Phone", "Phone", "string", "200px"));
			columns.Add(new GridColumn("Picture", "Picture", "string", "200px"));
			columns.Add(new GridColumn("Is Active", "IsActive", "bool", "200px"));
			columns.Add(new GridColumn("Balance", "Balance", "string", "200px"));
			columns.Add(new GridColumn("Eye Color", "EyeColor", "string", "200px"));
			columns.Add(new GridColumn("Registered", "Registered", "bool", "200px"));
			columns.Add(new GridColumn("Latitude", "Latitude", "number", "200px"));
			columns.Add(new GridColumn("Longitude", "Longitude", "number", "200px"));
			columns.Add(new GridColumn("Tags", "Tags", "string", "200px"));
			columns.Add(new GridColumn("Greeting", "Greeting", "string", "200px"));
			columns.Add(new GridColumn("GUID", "GUID", "string", "200px"));
			columns.Add(new GridColumn("Index", "Index", "number", "200px"));

			return columns.GetRange(0, count);
		}
	}
	public static class ObjectExtensions
	{
		public static T ToObject<T>(this IDictionary<string, object> source)
	   where T : class, new()
		{
			T someObject = new T();
			Type someObjectType = someObject.GetType();

			foreach (KeyValuePair<string, object> item in source)
			{
				someObjectType.GetProperty(item.Key).SetValue(someObject, item.Value, null);
			}

			return someObject;
		}

		public static IDictionary<string, object> AsDictionary(this object source, BindingFlags bindingAttr = BindingFlags.DeclaredOnly | BindingFlags.Public | BindingFlags.Instance)
		{
			return source.GetType().GetProperties(bindingAttr).ToDictionary
			(
				propInfo => propInfo.Name,
				propInfo => propInfo.GetValue(source, null)
			);

		}
	}
}