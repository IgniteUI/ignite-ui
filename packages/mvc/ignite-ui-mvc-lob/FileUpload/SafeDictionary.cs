using System;
using System.Collections.Generic;
using System.Web;

#if JQUERY
namespace Infragistics.Web.UI.EditorControls
#else
namespace Infragistics.Web.Mvc
#endif
{
    /// <summary>
    /// Usually used when you want to extend functionality of shared dictionary which holds information about uploaded files. Used in web garden/web farm scenario
    /// </summary>
    /// <typeparam name="TKey"></typeparam>
    /// <typeparam name="TValue"></typeparam>
    public interface ISafeDictionary<TKey, TValue> : IDictionary<TKey, TValue>
    {
        /// <summary>
        /// Check if the key exists in the dictionary, if not adds the value
        /// </summary>
        /// <param name="key"></param>
        /// <param name="value"></param>
        /// <returns></returns>
        bool CheckAndAdd(TKey key, TValue value);
    }

    /// <summary>
    /// Thread safe dictionary
    /// </summary>
    /// <typeparam name="TKey"></typeparam>
    /// <typeparam name="TValue"></typeparam>
    [Serializable]
    public class SafeDictionary<TKey, TValue> : ISafeDictionary<TKey, TValue>
    {
        #region Members
        private readonly object syncRoot = new object();
        private Dictionary<TKey, TValue> d = new Dictionary<TKey, TValue>(); 
        #endregion


        #region Properties
        #region Keys
        /// <summary>
        /// Returns the collection of keys
        /// </summary>
        public ICollection<TKey> Keys
        {
            get
            {
                ICollection<TKey> keys;
                lock (syncRoot)
                {
                    keys = d.Keys;
                }
                return keys;
            }
        } 
        #endregion

        #region Values
        /// <summary>
        /// Gets the collection containing the values
        /// </summary>
        public ICollection<TValue> Values
        {
            get
            {
                ICollection<TValue> values;
                lock (syncRoot)
                {
                    values = d.Values;
                }
                return values;
            }
        } 
        #endregion

        #region this[TKey key]
        /// <summary>
        /// Gets or sets the value associated with the specified key.
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public TValue this[TKey key]
        {
            get
            {
                TValue value;
                lock (syncRoot)
                {
                    value = d[key];
                }
                return value;
            }
            set
            {
                lock (syncRoot)
                {
                    d[key] = value;
                }
            }
        } 
        #endregion

        #region Count
        /// <summary>
        /// Gets the number of key/value pairs in the dictionary
        /// </summary>
        public int Count
        {
            get
            {
                int count = 0;
                lock (syncRoot)
                {
                    count = d.Count;
                }
                return count;
            }
        } 
        #endregion

        #region IsReadOnly
        /// <summary>
        /// Returns whether the dictionary is read only
        /// </summary>
        public bool IsReadOnly
        {
            get { return false; }
        } 
        #endregion
        #endregion

        #region Methods
        #region IDictionary<TKey,TValueMembers>
        /// <summary>
        /// Adds the specified key and value to the dictionary
        /// </summary>
        /// <param name="key"></param>
        /// <param name="value"></param>
        public void Add(TKey key, TValue value)
        {
            lock (syncRoot)
            {
                d.Add(key, value);
            }
        }

        /// <summary>
        /// Check if the key exists in the dictionary, if not adds the value
        /// </summary>
        /// <param name="key"></param>
        /// <param name="value"></param>
        /// <returns></returns>
        public bool CheckAndAdd(TKey key, TValue value)
        {
            bool isAdded = false;
            lock (syncRoot)
            {
                if (!d.ContainsKey(key))
                {
                    d.Add(key, value);
                    isAdded = true;
                }
            }

            return isAdded;
        }

        /// <summary>
        /// Check if the key exists in dictionary, if not adds the value
        /// </summary>
        /// <param name="keyValuePair"></param>
        /// <returns></returns>
        public bool CheckAndAdd(KeyValuePair<TKey, TValue> keyValuePair)
        {
            bool isAdded = false;
            lock (syncRoot)
            {
                if (!d.ContainsKey(keyValuePair.Key))
                {
                    Add(keyValuePair);
                    isAdded = true;
                }
            }

            return isAdded;
        }

        /// <summary>
        /// Check if the dictionary contains the specified key
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public bool ContainsKey(TKey key)
        {
            bool isContains = false;
            lock (syncRoot)
            {
                isContains = d.ContainsKey(key);
            }
            return isContains;
        }

        
        /// <summary>
        /// Removes from the dictionary item with the specified key
        /// </summary>
        /// <param name="key"></param>
        /// <returns></returns>
        public bool Remove(TKey key)
        {
            lock (syncRoot)
            {
                return d.Remove(key);
            }
        }

        /// <summary>
        /// Gets the value with the specified key
        /// </summary>
        /// <param name="key"></param>
        /// <param name="value"></param>
        /// <returns></returns>
        public bool TryGetValue(TKey key, out TValue value)
        {
            lock (syncRoot)
            {
                return d.TryGetValue(key, out value);
            }
        }
        #endregion

        #region ICollection<KeyValuePair<TKey,TValue>Members
        /// <summary>
        /// Adds the item to collection
        /// </summary>
        /// <param name="item"></param>
        public void Add(KeyValuePair<TKey, TValue> item)
        {
            lock (syncRoot)
            {
                ((ICollection<KeyValuePair<TKey, TValue>>)d).Add(item);
            }
        }

        /// <summary>
        /// Removes all keys and values from the dictionary
        /// </summary>
        public void Clear()
        {
            lock (syncRoot)
            {
                d.Clear();
            }
        }

        /// <summary>
        /// Check whether the dictionary contains the specific item
        /// </summary>
        /// <param name="item"></param>
        /// <returns></returns>
        public bool Contains(KeyValuePair<TKey, TValue> item)
        {
            return ((ICollection<KeyValuePair<TKey,
            TValue>>)d).Contains(item);
        }

        /// <summary>
        /// Copies the dictionary KeyCollection
        /// elements to an existing one-dimensional System.Array, starting at the specified array index.
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        public void CopyTo(KeyValuePair<TKey, TValue>[] array, int arrayIndex)
        {
            lock (syncRoot)
            {
                ((ICollection<KeyValuePair<TKey, TValue>>)d).CopyTo(array,
                arrayIndex);
            }
        }

        /// <summary>
        /// Removes the value with the specified key from the dictionary.
        /// </summary>
        /// <param name="item"></param>
        /// <returns></returns>
        public bool Remove(KeyValuePair<TKey, TValue> item)
        {
            lock (syncRoot)
            {
                return ((ICollection<KeyValuePair<TKey,
                TValue>>)d).Remove(item);
            }
        }

        #endregion

        #region IEnumerable<KeyValuePair<TKey,TValue>Members
        /// <summary>
        /// Returns an enumerator that iterates through the collection.
        /// </summary>
        /// <returns></returns>
        public IEnumerator<KeyValuePair<TKey, TValue>> GetEnumerator()
        {
            return ((ICollection<KeyValuePair<TKey, TValue>>)d).GetEnumerator();
        }

        #endregion

        #region IEnumerable Members
        /// <summary>
        /// Returns an enumerator that iterates through a collection.
        /// </summary>
        /// <returns>An System.Collections.IEnumerator object that can be used to iterate through the collection</returns>
        System.Collections.IEnumerator System.Collections.IEnumerable.GetEnumerator()
        {
            return ((System.Collections.IEnumerable)d).GetEnumerator();
        }

        #endregion
        #endregion
    }
}

