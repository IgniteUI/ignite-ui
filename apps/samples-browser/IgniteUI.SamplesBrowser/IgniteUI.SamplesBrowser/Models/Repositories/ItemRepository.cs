using System;
using System.Collections.Generic;
using System.Linq;
using IgniteUI.SamplesBrowser.Application;

namespace IgniteUI.SamplesBrowser.Models.Repositories
{
    /// <summary>
    /// A visitor's copy of sample data. Changes are kept for the visitor (in the session) when Save is called.
    /// </summary>
    public class ItemRepository<T> : IRepository<T> where T : class
    {
        /// <summary>Serializes Save: see there.</summary>
        private static readonly object SaveLock = new object();

        private List<T> items;
        private string _sessionKey;
        /// <summary>The changes since the data was read or saved, to apply again in Save.</summary>
        private readonly List<Action<List<T>>> _changes = new List<Action<List<T>>>();

        public ItemRepository(IEnumerable<T> items, string sessionKey)
        {
            this.items = items.ToList();
            this._sessionKey = sessionKey;
        }

        public IEnumerable<T> Get()
        {
            return items.AsQueryable();
        }

        public T Get(Predicate<T> condition)
        {
            return this.items.Find(condition);
        }

        public bool Update(T item, Predicate<T> condition)
        {
            if (condition == null || item == null)
            {
                throw new ArgumentNullException();
            }

            // In place. It was moved to the end, so that an edited record left a paged sample's page (on reload,
            // grid/rest-editing shows the first 20 orders and the edited one was gone).
            Action<List<T>> update = list =>
            {
                int i = list.FindIndex(condition);
                if (i != -1)
                    list[i] = item;
            };

            if (items.FindIndex(condition) == -1)
            {
                return false;
            }
            update(items);
            _changes.Add(update);
            return true;
        }

        public T Add(T item)
        {
            if (item == null)
            {
                throw new ArgumentNullException("item");
            }

            items.Add(item);
            _changes.Add(list => list.Add(item));
            return item;
        }

        public int Delete(Predicate<T> condition)
        {
            if (condition == null)
            {
                throw new ArgumentNullException("condition");
            }

            _changes.Add(list => list.RemoveAll(condition));
            return items.RemoveAll(condition);
        }

        /// <summary>
        /// Keeps the changes for the visitor. System.Web ran a visitor's requests one at a time (the session lock);
        /// ASP.NET Core runs them at once, as igGrid's REST updating sends its PUT, POST and DELETE requests, so the
        /// changes are applied to the visitor's current data, not to the copy this request read, which would lose
        /// the changes of the other requests.
        /// </summary>
        public void Save()
        {
            lock (SaveLock)
            {
                List<T> next;
                if (SamplesBrowserContext.GetSessionObject(this._sessionKey) is IEnumerable<T> stored)
                {
                    next = stored.ToList();
                    foreach (Action<List<T>> change in _changes)
                        change(next);
                }
                else
                {
                    next = items;
                }
                // The stored list is never changed afterwards; requests read and change their own copies.
                SamplesBrowserContext.SetSessionObject(this._sessionKey, next);
                items = new List<T>(next);
                _changes.Clear();
            }
        }

    }
}
