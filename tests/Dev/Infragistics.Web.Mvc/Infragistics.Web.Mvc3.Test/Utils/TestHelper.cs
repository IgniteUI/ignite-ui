using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Infragistics.Web.Mvc;
using System.Reflection;
using System.Collections;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System.Xml.Linq;

namespace Infragistics.Web.Mvc3.Test
{
	public static class TestHelper
	{
		#region AssertEqualHtml
		public static void AssertEqualHtml(string expectedHtml, string actualHtml)
		{
			if (!DeepEqualsWithNormalization(
					XDocument.Parse("<html>" + expectedHtml + "</html>"),
					XDocument.Parse("<html>" + actualHtml + "</html>")))
				throw new AssertFailedException(
					string.Format("TestHelper.AssertEqualHtml failed. Expected:<{0}>. Actual:<{1}>.",
						expectedHtml, actualHtml));
		}

		private static class Xsi
		{
			public static XNamespace xsi = "http://www.w3.org/2001/XMLSchema-instance";

			public static XName schemaLocation = xsi + "schemaLocation";
			public static XName noNamespaceSchemaLocation = xsi + "noNamespaceSchemaLocation";
		}

		private static bool DeepEqualsWithNormalization(XDocument doc1, XDocument doc2)
		{
			XDocument d1 = Normalize(doc1);
			XDocument d2 = Normalize(doc2);
			return XNode.DeepEquals(d1, d2);
		}

		private static XDocument Normalize(XDocument source)
		{
			return new XDocument(
				source.Declaration,
				source.Nodes().Select(n =>
				{
					// Remove comments, processing instructions, and text nodes that are
					// children of XDocument.  Only white space text nodes are allowed as
					// children of a document, so we can remove all text nodes.
					if (n is XComment || n is XProcessingInstruction || n is XText)
						return null;
					XElement e = n as XElement;
					if (e != null)
						return NormalizeElement(e);
					return n;
				}
				)
			);
		}

		private static IEnumerable<XAttribute> NormalizeAttributes(XElement element)
		{
			return element.Attributes()
					.Where(a => !a.IsNamespaceDeclaration &&
						a.Name != Xsi.schemaLocation &&
						a.Name != Xsi.noNamespaceSchemaLocation)
					.OrderBy(a => a.Name.NamespaceName)
					.ThenBy(a => a.Name.LocalName);
		}

		private static XNode NormalizeNode(XNode node)
		{
			// trim comments and processing instructions from normalized tree
			if (node is XComment || node is XProcessingInstruction)
				return null;
			XElement e = node as XElement;
			if (e != null)
				return NormalizeElement(e);
			// Only thing left is XCData and XText, so clone them
			return node;
		}

		private static XElement NormalizeElement(XElement element)
		{
			return new XElement(element.Name,
				NormalizeAttributes(element),
				element.Nodes().Select(n => NormalizeNode(n))
			);
		}
		#endregion // AssertEqualHtml

		#region AssertEqualModels
        public static void AssertEqualModels(IModel excpected, IModel actual, bool declaredOnly = true)
		{
            if (!AreEqualObjects(excpected, actual, declaredOnly))
				throw new AssertFailedException("TestHelper.AssertEqualModels failed.");
		}

		private static bool AreEqual(object o1, object o2)
		{
			if((o1 is IModel && o2 is IModel) ||
				(o1 is ValidatorErrorMessage && o2 is ValidatorErrorMessage))
			{
				return AreEqualObjects(o1, o2);
			}
			else if (o1 is string && o2 is string)
			{
				return o1 == o2;
			}
			else if (o1 is IEnumerable && o2 is IEnumerable)
			{
				return AreEqualEnumerables((IEnumerable)o1, (IEnumerable)o2);
			}
			else
			{
				return object.Equals(o1, o2);
			}
		}

		private static bool AreEqualObjects(object model1, object model2, bool declaredOnly = true)
		{
			Type model1Type = model1.GetType();

			if (!model1Type.IsInstanceOfType(model2))
				return false;

            PropertyInfo[] propertyInfos = (declaredOnly == true) ?
                model1Type.GetProperties(BindingFlags.Public | BindingFlags.GetProperty | BindingFlags.Instance | BindingFlags.DeclaredOnly) :
                model1Type.GetProperties(BindingFlags.Public | BindingFlags.GetProperty | BindingFlags.Instance);

			foreach (PropertyInfo propertyInfo in propertyInfos)
			{
				object value1 = propertyInfo.GetValue(model1, null);
				object value2 = propertyInfo.GetValue(model2, null);

				if (!AreEqual(value1, value2))
					return false;
			}

			return true;
		}

		private static bool AreEqualEnumerables(IEnumerable e1, IEnumerable e2)
		{
			IEnumerator enumerator1 = e1.GetEnumerator();
			IEnumerator enumerator2 = e2.GetEnumerator();

			bool e1HasNext = enumerator1.MoveNext();
			bool e2HasNext = enumerator2.MoveNext();
			while (e1HasNext && e2HasNext)
			{
				if (!AreEqual(enumerator1.Current, enumerator2.Current))
					return false;

				e1HasNext = enumerator1.MoveNext();
				e2HasNext = enumerator2.MoveNext();
			}

			//the collections should have the same number of elements
			return !e1HasNext && !e2HasNext;
		}
		#endregion // AssertEqualModels
	}
}
