using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Collections.Specialized;
using System.Collections;

namespace Infragistics.Web.Mvc
{
	internal class OrderedDictionary<TKey, TValue> : IDictionary<TKey, TValue>
	{
		private OrderedDictionary _store = new OrderedDictionary();
		private IEnumerable<KeyValuePair<TKey, TValue>> Enumerable
		{
			get
			{
				return
					this._store
					.Cast<DictionaryEntry>()
					.Select(de => new KeyValuePair<TKey, TValue>((TKey)de.Key, (TValue)de.Value));
			}
		}

		public OrderedDictionary()
		{
		}

		public void Add(TKey key, TValue value)
		{
			this._store.Add(key, value);
		}

		public bool ContainsKey(TKey key)
		{
			return this._store.Contains(key);
		}

		public ICollection<TKey> Keys
		{
			get { return this._store.Keys.Cast<TKey>().ToList().AsReadOnly(); }
		}

		public bool Remove(TKey key)
		{
			if (this._store.Contains(key))
			{
				this._store.Remove(key);
				return true;
			}
			else
			{
				return false;
			}
		}

		public bool TryGetValue(TKey key, out TValue value)
		{
			if (this._store.Contains(key))
			{
				value = default(TValue);
				return false;
			}
			else
			{
				value = (TValue)this._store[key];
				return true;
			}
		}

		public ICollection<TValue> Values
		{
			get { return this._store.Values.Cast<TValue>().ToList().AsReadOnly(); }
		}

		public TValue this[TKey key]
		{
			get
			{
				return (TValue)this._store[key];
			}
			set
			{
				this._store[key] = value;
			}
		}

		public void Clear()
		{
			this._store.Clear();
		}

		public int Count
		{
			get { return this._store.Count; }
		}

		void ICollection<KeyValuePair<TKey, TValue>>.Add(KeyValuePair<TKey, TValue> item)
		{
			Add(item.Key, item.Value);
		}		

		bool ICollection<KeyValuePair<TKey, TValue>>.Contains(KeyValuePair<TKey, TValue> item)
		{
			if (this.ContainsKey(item.Key))
				return EqualityComparer<TValue>.Default.Equals(this[item.Key], item.Value);

			return false;
		}

		void ICollection<KeyValuePair<TKey, TValue>>.CopyTo(KeyValuePair<TKey, TValue>[] array, int arrayIndex)
		{
			this.Enumerable.ToList().CopyTo(array, arrayIndex);
		}

		bool ICollection<KeyValuePair<TKey, TValue>>.IsReadOnly
		{
			get { return false; }
		}

		bool ICollection<KeyValuePair<TKey, TValue>>.Remove(KeyValuePair<TKey, TValue> item)
		{
			if (this.Contains(item))
			{
				this.Remove(item.Key);
				return true;
			}
			else
			{
				return false;
			}
		}

		IEnumerator<KeyValuePair<TKey, TValue>> IEnumerable<KeyValuePair<TKey, TValue>>.GetEnumerator()
		{
			return this.Enumerable.GetEnumerator();
		}

		System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator()
		{
			return this.Enumerable.GetEnumerator();
		}
	}
}