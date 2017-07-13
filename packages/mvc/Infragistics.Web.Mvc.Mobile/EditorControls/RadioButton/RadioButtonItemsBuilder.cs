#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
using System.Linq.Expressions;
#endregion //usings

namespace Infragistics.Web.Mvc.Mobile
{
	#region RadioButtonModelsBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the RadioButtonGroup Items collection in the MVC View
	/// </summary>
	public class RadioButtonModelsBuilder : ICollection<RadioButtonModel>
	{
		#region Members
		private List<RadioButtonModel> _groupItems = new List<RadioButtonModel>();
		#endregion

		#region MenuItems
		/// <summary>
		/// List of sorted fields
		/// </summary>
		public List<RadioButtonModel> GroupItems
		{
			get
			{
				return this._groupItems;
			}
		}
		#endregion // MenuItems

		#region  Chained Methods
		/// <summary>
		/// returns an object of RadioButtonModelWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public RadioButtonWrapper RadioButton()
		{
			var radioButton = new RadioButtonWrapper(null);
			_groupItems.Add(radioButton.Model);
			return radioButton;
		}

		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<RadioButtonModel> GetEnumerator()
		{
			return _groupItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		IEnumerator IEnumerable.GetEnumerator()
		{
			return _groupItems.GetEnumerator();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		void ICollection<RadioButtonModel>.Add(RadioButtonModel s)
		{
			_groupItems.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<RadioButtonModel>.Clear()
		{
			_groupItems.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<RadioButtonModel>.Remove(RadioButtonModel s)
		{
			return _groupItems.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<RadioButtonModel>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<RadioButtonModel>.Count
		{
			get
			{
				return _groupItems.Count;
			}
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<RadioButtonModel>.Contains(RadioButtonModel s)
		{
			return _groupItems.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<RadioButtonModel>.CopyTo(RadioButtonModel[] array, int arrayIndex)
		{
			_groupItems.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
	#endregion //RadioButtonModelsBuilder
}