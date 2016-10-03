using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.Web.Mvc3.Test
{
	public static class ExceptionHelper
	{
		public static void ExpectException<TException>(Action action)
			where TException : Exception
		{
			try
			{
				action();
			}
			catch (TException)
			{
				return;
			}

			Assert.Fail("Expected exception of type " + typeof(TException) + ".");
		}
	}
}
