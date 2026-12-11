#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using Infragistics.Web.Mvc.Mobile;
using System.Reflection;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region WrappedListViewResponse
    /// <summary>
    /// 
    /// </summary>
    [Serializable]
    public class WrappedListViewResponse
    {
		#region Private
		/// <summary>
		/// grid model reference
		/// </summary>
		private IListViewModel _model = null;
		private bool _processed = false;
		#endregion

        #region Constructor
        /// <summary>
        /// 
        /// </summary>
        /// <param name="data"></param>
        public WrappedListViewResponse(object data)
        {
            this.Records = data;
            this.Metadata = new Dictionary<string, object>();
			DateTime dt = DateTime.Now;
			double ms = DateExtensions.CalculateOffsetWithDaylightSavings(dt);
            this.Metadata.Add("timezoneOffset", ms);
        }
		/// <summary>
		/// 
		/// </summary>
		/// <param name="data"></param>
		public WrappedListViewResponse(object data, ListViewModel list) : this(data)
		{
			_model = list;
		}
        #endregion

        #region Properties
        /// <summary>
        /// object holding a list of arrays of objects
        /// </summary>
        public object Records { get; set; }
        /// <summary>
        /// total number of records in the data source
        /// </summary>
        public int TotalRecordsCount { get; set; }
        /// <summary>
        /// extra metadata that may be sent by some features (such as GroupBy, in the case of remote paging)
        /// </summary>
        public Dictionary<string, object> Metadata { get; set; }
        #endregion

        #region Methods
        /// <summary>
        /// Add metadata for the specified key
        /// If key exists overwrite the previous value otherwise add value
        /// </summary>
        /// <param name="key"></param>
        /// <param name="value"></param>
        public void AddMetadata(string key, object value)
        {
            if (this.Metadata.ContainsKey(key))
            {
                this.Metadata[key] = value;
            }
            else
            {
                this.Metadata.Add(key, value);
            }
        }
        #endregion

		#region Internal Methods
		/// <summary>
		/// we need to have this in a separate method because data is not always available directly in the constructor, but is added subsequently, so we need 
		/// to check for dates and so on , before the response gets rendered to json when it's not too early
		/// </summary>
		internal void ProcessMetadata()
		{
			Dictionary<string, Dictionary<string, int>> offsets = null;
			if (this._processed || this._model == null)
			{
				return;
			}
			if (this.Records is List<object> && ((List<object>)this.Records).Count > 0)
			{
				this._processed = true;
			}
			else
			{
				return;
			}
			//A.T. 2 May now iterate over all records in order to calculate the daylight savings offset for every separate date
			// note that it's safe to do so, because the Queryables have already been expanded 
			bool hasDates = false;
			foreach (ListViewCustomBinding binding in this._model.Bindings.CustomBindings)
			{
				if (binding.DataType == "date")
				{
					hasDates = true;
					break;
				}
			}
			// do this only if we have columns of type date
			if (hasDates)
			{
				List<object> records = (List<object>)this.Records;
				Type t = null;
				bool? _list = null;
				int count = 0;
				foreach (object record in records)
				{
					if (_list == null)
					{
						if (record is Dictionary<string, object>)
						{
							_list = false;
						}
						else
						{
							_list = true;
						}
					}
					if (offsets == null)
					{
						offsets = new Dictionary<string, Dictionary<string, int>>();
						this.Metadata.Add("timezoneOffsets", offsets);
					}
					if (t == null && _list.Value)
					{
						t = record.GetType();
					}
					foreach (ListViewCustomBinding col in this._model.Bindings.CustomBindings)
					{
						if (col.DataType == "date")
						{
							// get the primary key value
							object primaryKeyValue = null;
							PropertyInfo pi;
							if (this._model.Bindings.PrimaryKey != null)
							{
								if (_list.Value)
								{
									pi = t.GetProperty(this._model.Bindings.PrimaryKey);
									primaryKeyValue = pi.GetValue(record, new object[] { });
								}
								else
								{
									primaryKeyValue = ((Dictionary<string, object>)record)[this._model.Bindings.PrimaryKey];
								}
							}
							else
							{
								primaryKeyValue = count;
							}
							DateTime dtval;
							int offset;
							object dtvalObject = null;
							// get the date time value
							if (_list.Value)
							{
								pi = t.GetProperty(col.FieldName);
								dtvalObject = pi.GetValue(record, new object[] { });
							}
							else
							{
								// M.H. 31 Aug 2012 Fix for bug #120214: A server-side exception is thrown when the root grid has an unbound date column (which has no values assigned to it via SetUnboundValues)
								((Dictionary<string, object>)record).TryGetValue(col.FieldName, out dtvalObject);
							}
							if (dtvalObject == null)
							{
								offset = 0;
							}
							else
							{
								dtval = (DateTime)dtvalObject;
								// get the offset
								offset = (int)DateExtensions.CalculateOffsetWithDaylightSavings(dtval);
							}
							// store the offset
							if (!offsets.ContainsKey(primaryKeyValue.ToString()))
							{
								offsets.Add(primaryKeyValue.ToString(), new Dictionary<string, int>());
							}
							// this shouldn't happen because the primary key is supposed to be unique, but just in case. 
							if (!offsets[primaryKeyValue.ToString()].ContainsKey(col.FieldName))
							{
								offsets[primaryKeyValue.ToString()].Add(col.FieldName, offset);
							}
						}
					}
					count++;
				}
			}
		}

		#endregion
    }
    #endregion //WrappedListViewResponse
}