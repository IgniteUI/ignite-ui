using System.Collections.Generic;
using System.Collections.Specialized;
using System.Collections;
namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

#if WINFORMS
    public
#else
    internal
#endif
    class ArrayListCollection<T> : IList<T>, INotifyCollectionChanged
    {
        public ArrayListCollection()
        {
            this.Inner = new ArrayList();
        }

        public ArrayList Inner { get; private set; }

        public event NotifyCollectionChangedEventHandler CollectionChanged;

        public int IndexOf(T item)
        {
            return this.Inner.IndexOf(item);
        }

        public void Insert(int index, T item)
        {
            this.Inner.Insert(index, item);
            this.TriggerItemAdded(index, item);
        }

        public void RemoveAt(int index)
        {
            T item = (T)this.Inner[index];
            this.Inner.RemoveAt(index);
            this.TriggerItemRemoved(index, item);
        }

        public T this[int index]
        {
            get
            {
                return (T)this.Inner[index];
            }
            set
            {
                this.Inner[index] = value;
            }
        }

        public void Add(T item)
        {
            this.Inner.Add(item);
            this.TriggerItemAdded(this.Inner.Count - 1, item);
        }

        public void Clear()
        {
            this.Inner.Clear();
            this.TriggerClear();
        }

        public bool Contains(T item)
        {
            return this.Inner.Contains(item);
        }

        public void CopyTo(T[] array, int arrayIndex)
        {
            throw new System.NotImplementedException();
        }

        public int Count
        {
            get { return this.Inner.Count; }
        }

        public bool IsReadOnly
        {
            get { return false; }
        }

        public bool Remove(T item)
        {
            int index = this.Inner.IndexOf(item);
            if (index >= 0)
            {
                this.Inner.RemoveAt(index);            
                this.TriggerItemRemoved(index, item);
                return true;
            }

            return false;
        }

        //the ArrayList in ext.dll doesn't have a GetEnumerator implementation so we have to write one
        private IEnumerable<T> Enumerate()
        {
            for (int i = 0; i < this.Inner.Count; i++)
            {
                yield return (T)this.Inner[i];
            }
        }

        public IEnumerator<T> GetEnumerator()
        {
            return this.Enumerate().GetEnumerator();
        }

        IEnumerator IEnumerable.GetEnumerator()
        {
            return this.GetEnumerator();
        }

        private void TriggerItemAdded(int index, T item)
        {
            if (this.CollectionChanged != null)
            {
                NotifyCollectionChangedEventArgs args =
                    new NotifyCollectionChangedEventArgs(
                        NotifyCollectionChangedAction.Add,
                        item,
                        index);

                this.CollectionChanged(this, args);
            }
        }

        private void TriggerItemRemoved(int index, T item)
        {
            if (this.CollectionChanged != null)
            {
                NotifyCollectionChangedEventArgs args =
                    new NotifyCollectionChangedEventArgs(
                        NotifyCollectionChangedAction.Remove,
                        item,
                        index);

                this.CollectionChanged(this, args);
            }
        }

        private void TriggerClear()
        {
            if (this.CollectionChanged != null)
            {
                NotifyCollectionChangedEventArgs args =
                    new NotifyCollectionChangedEventArgs(
                        NotifyCollectionChangedAction.Reset,
                        null,
                        -1);

                this.CollectionChanged(this, args);
            }
        }
    }
}
