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
	#region CheckBoxModelsBuilder
	/// <summary>
	/// helper class to allow usage of Lambda expressions in order to build the CheckBoxGroup Items collection in the MVC View
	/// </summary>
	public class CheckBoxModelsBuilder : ICollection<CheckBoxModel> 
	{
		#region Members
		private List<CheckBoxModel> _groupItems = new List<CheckBoxModel>();
		#endregion

		#region MenuItems
		/// <summary>
		/// List of sorted fields
		/// </summary>
		public List<CheckBoxModel> GroupItems
		{
			get
			{
				return this._groupItems;
			}
		}
		#endregion // MenuItems

		#region  Chained Methods
		/// <summary>
		/// returns an object of CheckBoxModelWrapper which can be chained
		/// </summary>
		/// <returns></returns>
		public CheckBoxWrapper CheckBox()
		{
			var CheckBox = new CheckBoxWrapper(null);
			_groupItems.Add(CheckBox.Model);
			return CheckBox;
		}

		#endregion

		#region overrides
		/// <summary>
		/// 
		/// </summary>
		/// <returns></returns>
		public IEnumerator<CheckBoxModel> GetEnumerator()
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
		void ICollection<CheckBoxModel>.Add(CheckBoxModel s)
		{
			_groupItems.Add(s);
		}

		/// <summary>
		/// 
		/// </summary>
		void ICollection<CheckBoxModel>.Clear()
		{
			_groupItems.Clear();
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="s"></param>
		/// <returns></returns>
		bool ICollection<CheckBoxModel>.Remove(CheckBoxModel s)
		{
			return _groupItems.Remove(s);
		}

		/// <summary>
		/// 
		/// </summary>
		bool ICollection<CheckBoxModel>.IsReadOnly
		{
			get
			{

				return false;

			}
		}

		/// <summary>
		/// 
		/// </summary>
		int ICollection<CheckBoxModel>.Count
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
		bool ICollection<CheckBoxModel>.Contains(CheckBoxModel s)
		{
			return _groupItems.Contains(s);
		}

		/// <summary>
		/// 
		/// </summary>
		/// <param name="array"></param>
		/// <param name="arrayIndex"></param>
		void ICollection<CheckBoxModel>.CopyTo(CheckBoxModel[] array, int arrayIndex)
		{
			_groupItems.CopyTo(array, arrayIndex);
		}
		#endregion //overrides
	}
	#endregion //CheckBoxModelsBuilder
}