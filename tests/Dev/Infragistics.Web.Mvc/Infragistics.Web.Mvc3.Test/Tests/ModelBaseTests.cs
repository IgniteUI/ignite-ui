using System;
using System.Text;
using System.Collections.Generic;
using System.Linq;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using Infragistics.Web.Mvc;
using System.Collections;

namespace Infragistics.Web.Mvc3.Test.Tests
{
	[TestClass]
	public class ModelBaseTests
	{
		public class SubModelBase : ModelBase
		{
			public new SubModelBase SetString(string property, string value)
			{
				base.SetString(property, value);
				return this;
			}

			public new string GetString(string property)
			{
				return base.GetString(property);
			}

			public new SubModelBase SetBool(string property, bool? value)
			{
				base.SetBool(property, value);
				return this;
			}

			public new bool? GetBool(string property)
			{
				return base.GetBool(property);
			}

			public new SubModelBase SetInt(string property, int? value)
			{
				base.SetInt(property, value);
				return this;
			}

			public new int? GetInt(string property)
			{
				return base.GetInt(property);
			}

			public new SubModelBase SetDouble(string property, double? value)
			{
				base.SetDouble(property, value);
				return this;
			}

			public new double? GetDouble(string property)
			{
				return base.GetDouble(property);
			}

			public new SubModelBase SetChar(string property, char? value)
			{
				base.SetChar(property, value);
				return this;
			}

			public new char? GetChar(string property)
			{
				return base.GetChar(property);
			}

			public new SubModelBase SetStringEnum<T>(string property, T? value) where T : struct
			{
				base.SetStringEnum<T>(property, value);
				return this;
			}

			public new T? GetStringEnum<T>(string property) where T : struct
			{
				return base.GetStringEnum<T>(property);
			}

			public new SubModelBase SetDateTime(string property, DateTime? value)
			{
				base.SetDateTime(property, value);
				return this;
			}

			public new DateTime? GetDateTime(string property)
			{
				return base.GetDateTime(property);
			}

			public new SubModelBase SetIEnumerable<T>(string property, T value) where T : IEnumerable, new()
			{
				base.SetIEnumerable<T>(property, value);
				return this;
			}

			public new T GetIEnumerable<T>(string property) where T : IEnumerable, new()
			{
				return base.GetIEnumerable<T>(property);
			}

			public new SubModelBase SetModel<T>(string property, T value) where T : IModel, new()
			{
				base.SetModel<T>(property, value);
				return this;
			}

			public new T GetModel<T>(string property) where T : IModel, new()
			{
				return base.GetModel<T>(property);
			}
		}

		public class NullModel : IModel
		{
			public string ToJson()
			{
				return null;
			}
		}

		public enum TestEnum
		{
			Value1,
			Value2
		}

		[TestMethod]
		public void ModelBaseSetSimpleBool()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetBool("bool_prop", true);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ bool_prop: true }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleBool()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetBool("bool_prop", true);

			//Act
			bool? value = m.GetBool("bool_prop");

			//Assert
			Assert.AreEqual(true, value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleDouble()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetDouble("double_prop", 5.5d);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ double_prop: 5.5 }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleDouble()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetDouble("double_prop", 5.5d);

			//Act
			double? value = m.GetDouble("double_prop");

			//Assert
			Assert.AreEqual(5.5d, value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleIEnumerable()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetIEnumerable("ienum_prop", new List<string> { "a", "b", "c" });

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ ienum_prop: [ 'a', 'b', 'c' ] }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleIEnumerable()
		{
			//Arrange
			List<string> list = new List<string> { "a", "b", "c" };
			SubModelBase m =
				new SubModelBase()
				.SetIEnumerable("ienum_prop", list);

			//Act
			var value = m.GetIEnumerable<List<string>>("ienum_prop");

			//Assert
			Assert.AreSame(list, value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleInt()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetInt("int_prop", 6);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ int_prop: 6 }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleInt()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetInt("int_prop", 6);

			//Act
			int? value = m.GetInt("int_prop");

			//Assert
			Assert.AreEqual(6, value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleModel()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetModel("model_prop", 
					new SubModelBase()
					.SetInt("int", 5));

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ model_prop: { int: 5 } }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleModel()
		{
			//Arrange
			SubModelBase mv = 
				new SubModelBase()
				.SetInt("int", 5);
			SubModelBase m =
				new SubModelBase()
				.SetModel("model_prop", mv);

			//Act
			SubModelBase value = m.GetModel<SubModelBase>("model_prop");

			//Assert
			Assert.AreEqual(mv, value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleString()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetString("string_prop", "simple string");

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ string_prop: 'simple string' }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleString()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetString("string_prop", "simple string");

			//Act
			string value = m.GetString("string_prop");

			//Assert
			Assert.AreEqual("simple string", value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleDateTime()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetDateTime("date_prop", new DateTime(2001, 2, 3, 4, 5, 6, 7));

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ date_prop: new Date(2001, 1, 3, 4, 5, 6, 7) }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleDateTime()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetDateTime("date_prop", new DateTime(2001, 1, 2));

			//Act
			DateTime? value = m.GetDateTime("date_prop");

			//Assert
			Assert.AreEqual(new DateTime(2001, 1, 2), value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleChar()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetChar("char_prop", 'a');

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ char_prop: 'a' }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleChar()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetChar("char_prop", 'b');

			//Act
			char? value = m.GetChar("char_prop");

			//Assert
			Assert.AreEqual('b', value);
		}

		[TestMethod]
		public void ModelBaseSetSimpleStringEnum()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetStringEnum<TestEnum>("enum_prop", TestEnum.Value2);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ enum_prop: 'value2' }", json);
		}

		[TestMethod]
		public void ModelBaseGetSimpleStringEnum()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetStringEnum<TestEnum>("enum_prop", TestEnum.Value2);

			//Act
			TestEnum? value = m.GetStringEnum<TestEnum>("enum_prop");

			//Assert
			Assert.AreEqual(TestEnum.Value2, value);
		}

		[TestMethod]
		public void ModelBaseEmptyCollectionsReturned()
		{
			//Arrange
			SubModelBase m = new SubModelBase();

			//Act
			List<string> list = m.GetIEnumerable<List<string>>("prop");

			//Assert
			Assert.IsNotNull(list);
			Assert.AreEqual(0, list.Count);
		}

		[TestMethod]
		public void ModelBaseNewModelsReturned()
		{
			//Arrange
			SubModelBase m = new SubModelBase();

			//Act
			NullModel m1 = m.GetModel<NullModel>("prop");

			//Assert
			Assert.IsNotNull(m1);
		}

		[TestMethod]
		public void ModelBaseOrderOfInsertionIsPreserved()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetInt("prop1", 1)
				.SetInt("prop2", 2)
				.SetInt("prop1", 10)
				.SetInt("prop3", 3)
				.SetInt("prop2", 20);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.IsNotNull("{ prop1: 10, prop2: 20, prop3: 3 }", json);
		}

		[TestMethod]
		public void ModelBaseStringQuotesAreEscaped()
		{
			//Arrange
			SubModelBase m =
				new SubModelBase()
				.SetString("string_prop", "string ' \" with quotes ''\"\"");

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ string_prop: 'string \\' \" with quotes \\'\\'\"\"' }", json);
		}

		[TestMethod]
		public void ModelBasePreserveNullsSetExplicitly()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetInt("int_prop", null);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ int_prop: null }", json);
		}

		[TestMethod]
		public void ModelBaseSkipEmptyCollections()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetString("string_prop", "string")
				.SetIEnumerable("collection", new List<string>());

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ string_prop: 'string' }", json);
		}

		[TestMethod]
		public void ModelBaseSkipNullModels()
		{
			//Arrange
			SubModelBase m = new SubModelBase()
				.SetString("string_prop", "string")
				.SetModel("model", new NullModel());

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ string_prop: 'string' }", json);
		}

		[TestMethod]
		public void ModelBaseSkipUnkown()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetIEnumerable("collection", new List<object> { "a", Guid.NewGuid(), 1, 7.6d, new StringBuilder() });

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ collection: [ 'a', null, 1, 7.6, null ] }", json);
		}

		[TestMethod]
		public void ModelBaseComplexModel()
		{
			//Arrange
			SubModelBase m = 
				new SubModelBase()
				.SetIEnumerable("col1", 
					new List<object> 
					{ 
						new SubModelBase().SetInt("m1_i", 5),
						new SubModelBase()
							.SetString("m2_str", "str")
							.SetModel("model",
								new SubModelBase().SetBool("mm", false))
					})
				.SetInt("m_i", 10);

			//Act
			string json = m.ToJson();

			//Assert
			Assert.AreEqual("{ col1: [ { m1_i: 5 }, { m2_str: 'str', model: { mm: false } } ], m_i: 10 }", json);
		}
	}
}
