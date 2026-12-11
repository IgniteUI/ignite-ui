#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Reflection;
#endregion //usings

namespace Infragistics.Web.Mvc
{
	#region WrappedGridResponse
	/// <summary>
	/// 
	/// </summary>
	[Serializable]
	public class WrappedGridResponse
	{
		#region Private
		/// <summary>
		/// grid model reference
		/// </summary>
		private IGridModel _model = null;
		private bool _processed = false;
		#endregion
		#region Constructor
		/// <summary>
		/// 
		/// </summary>
		/// <param name="data"></param>
		/// <param name="model"></param>
		public WrappedGridResponse(object data, IGridModel model)
		{
			this.Records = data;
			this.Metadata = new Dictionary<string, object>();
			DateTime dt = DateTime.Now;
			double ms = DateExtensions.CalculateOffsetWithDaylightSavings(dt);
			this.Metadata.Add("timezoneOffset", ms);
			this._model = model;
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
		/// Processes the timezone offsets.It should be called in case of model has columns of type datetime
		/// The method iterates through records and for each datetime column adds datetime offset in object with key specified by metadataOffsetKey
		/// </summary>
		/// <param name="records">The records.</param>
		/// <param name="metadataOffsetKey">The metadata offset key.</param>
		internal void ProcessOffsets(List<object> records, string metadataOffsetKey = "timezoneOffsets")
		{
			Dictionary<string, Dictionary<string, int>> offsets = null;
			Type t = null;
			bool? _list = null;
			bool hasMetadataUnboundValues = this.Metadata.ContainsKey("unboundValues");
			// takes value of the metadata with key metadataOffsetKey(if it is already in the dictionary metadata)
			if (this.Metadata.ContainsKey(metadataOffsetKey))
			{
				offsets = (Dictionary<string, Dictionary<string, int>>)this.Metadata[metadataOffsetKey];
			}
			int count = 0;
			var childKeyProp = this._model.GetType().GetProperty("ChildDataKey");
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
					this.Metadata.Add(metadataOffsetKey, offsets);
				}
				if (t == null && _list.Value)
				{
					t = record.GetType();
				}
				foreach (GridColumn col in this._model.Columns)
				{
					if ((col.DataType == "date" || col.DataType == "time" ) && col.DateDisplayType == null)
					{
						// get the primary key value
						object primaryKeyValue = null;
						PropertyInfo pi;
						if (this._model.PrimaryKey != null)
						{
							if (_list.Value)
							{
								pi = t.GetProperty(this._model.PrimaryKey);
								// M.H. 30 Aug 2012 Fix for bug #119851
								if (pi == null && col.IsUnbound)
								{
									continue;
								}
								primaryKeyValue = pi.GetValue(record, new object[] { });
							}
							else
							{
								primaryKeyValue = ((Dictionary<string, object>)record)[this._model.PrimaryKey];
							}
						}
						else
						{
							primaryKeyValue = count;
						}
						int offset;
						object dtvalObject = null;
						// get the date time value
						if (_list.Value)
						{
							pi = t.GetProperty(col.Key);
							// M.H. 30 Aug 2012 Fix for bug #119851
							if (pi == null && col.IsUnbound)
							{
								if (hasMetadataUnboundValues)
								{
									object unboundValues = Metadata["unboundValues"];
									// M.H. 11 Sep 2012 Fix for bug #120867
									if (unboundValues is Dictionary<string, Dictionary<string, object>>)
									{
										Dictionary<string, Dictionary<string, object>> vals = (Dictionary<string, Dictionary<string, object>>)unboundValues;
										Dictionary<string, object> val;
										if (vals.TryGetValue(col.Key, out val) && !val.TryGetValue(primaryKeyValue.ToString(), out dtvalObject))
										{
											dtvalObject = null;
										}
									}
									else if (unboundValues is Dictionary<string, List<object>>)
									{
										Dictionary<string, List<object>> vals = (Dictionary<string, List<object>>)unboundValues;
										List<object> list;
										if (vals.TryGetValue(col.Key, out list) && list.Count > count)
										{
											dtvalObject = list[count];
										}
									}
								}
								else
								{
									dtvalObject = null;
								}
							}
							else
							{
								dtvalObject = pi.GetValue(record, new object[] { });
							}
						}
						else
						{
							// M.H. 31 Aug 2012 Fix for bug #120214: A server-side exception is thrown when the root grid has an unbound date column (which has no values assigned to it via SetUnboundValues)
							((Dictionary<string, object>)record).TryGetValue(col.Key, out dtvalObject);
						}
						// L.A. 27 February 2013 - Fixing bug #134198
						// Error when binding Grid to DataTable containing DateTime column which has null values.
						if (dtvalObject == null || dtvalObject == DBNull.Value)
						{
							offset = 0;
						}
						else
						{
							if (dtvalObject is DateTime)
							{
								offset = (int)DateExtensions.CalculateOffsetWithDaylightSavings((DateTime)dtvalObject);
							}
							else if (dtvalObject is DateTimeOffset)
							{
								offset = (int)DateExtensions.CalculateOffsetWithDaylightSavings((DateTimeOffset)dtvalObject);
							}
							else
							{
								offset = 0;
							}
						}
						// M.H. 20 Jun 2013 Fix for bug #144519: Microsoft Jscript runtime error is thrown when filter is applied and binding points to empty remote data.
						if (primaryKeyValue == null)
						{
							continue;
						}
						// store the offset
						if (!offsets.ContainsKey(primaryKeyValue.ToString()))
						{
							offsets.Add(primaryKeyValue.ToString(), new Dictionary<string, int>());
						}
						// this shouldn't happen because the primary key is supposed to be unique, but just in case. 
						if (!offsets[primaryKeyValue.ToString()].ContainsKey(col.Key))
						{
							offsets[primaryKeyValue.ToString()].Add(col.Key, offset);
						}
					}
				}
				if (childKeyProp != null)
				{
					string childkey = (string)childKeyProp.GetValue(this._model, new Object[] { });
					if (childkey != null)
					{
						List<object> childKeyValue = null;
						object res;
						if (_list.Value)
						{
							var pi = t.GetProperty(childkey);
							res = pi.GetValue(record, new object[] { });
						}
						else
						{
							((Dictionary<string, object>)record).TryGetValue(childkey, out res);
						}
						if (res is IEnumerable<object>)
						{
							childKeyValue = ((IEnumerable<object>)res).ToList();
							if (childKeyValue != null && childKeyValue.Count > 0)
							{
								this.ProcessOffsets(childKeyValue);
							}
						}
					}
				}
				count++;
			}
		}
		/// <summary>
		/// we need to have this in a separate method because data is not always available directly in the constructor, but is added subsequently, so we need 
		/// to check for dates and so on , before the response gets rendered to json when it's not too early
		/// </summary>
		internal void ProcessMetadata()
		{
			if (this._processed)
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
			foreach (GridColumn col in this._model.Columns)
			{
				if (col.DataType == "date" || col.DataType == "time")
				{
					hasDates = true;
					break;
				}
			}
			// do this only if we have columns of type date
			if (hasDates)
			{
				this.ProcessOffsets((List<object>)this.Records);
			}
		}

		#endregion
	}
	#endregion //WrappedGridResponse
}