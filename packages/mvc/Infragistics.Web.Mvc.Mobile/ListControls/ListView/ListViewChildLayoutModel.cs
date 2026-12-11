using System;
using System.Collections.Generic;


namespace Infragistics.Web.Mvc.Mobile
{
    /// <summary>
	/// the ListViewChildLayoutModel class extends the ListViewModel, by adding properties 
    /// such as Key
    /// </summary>
	public class ListViewChildLayoutModel : ListViewModel, IListViewChildLayoutModel, IListViewModel
    {
        /// <summary>
        /// defines the property where children are located in the parent entity
        /// </summary>
        public string Key
        {
            get { return GetString("key"); }
            set { SetString("key", value); }
        }

		
        /// <summary>
        /// <see cref="ModelBase.JsonFromModelStore(IDictionary&lt;string, object&gt;)"/>
        /// </summary>
        /// <param name="store"></param>
        /// <returns></returns>
		protected override string JsonFromModelStore(IDictionary<string, object> store)
		{
			if (string.IsNullOrEmpty(Key))
				return null;
			this.SetBool("odata", null);
			return base.JsonFromModelStore(store);
		}
    }
}
