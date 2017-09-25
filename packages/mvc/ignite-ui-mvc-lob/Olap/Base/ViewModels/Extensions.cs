using System;
using System.Collections;
using System.Collections.Generic;
using System.ComponentModel;
using System.Linq;
using System.Linq.Expressions;
using System.Reflection;
using System.Windows;
using Infragistics.Olap.Data;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provides set of extension methods.
    /// </summary>
    internal static class Extensions
    {
        private static MethodInfo groupByMethodInfo = typeof(Queryable).GetMethods()
            .Where(m => m.Name == "GroupBy" && m.IsGenericMethod && m.GetParameters().Count() == 2).First();

        private static MethodInfo toListMethodInfo = typeof(Enumerable).GetMethods().Where(m => m.Name == "ToList" && m.IsGenericMethod).First();

        /// <summary>
        /// Converts two-dimesional array to list of one-dimensional arrays.
        /// </summary>
        /// <typeparam name="T">The type of the items.</typeparam>
        /// <param name="arrray">The two-dimensional array where items are stored.</param>
        /// <returns>The list of one-dimensional arrays.</returns>
        internal static List<T[]> ToList<T>(this T[,] arrray)
        {
            List<T[]> list = new List<T[]>();

            for (int i = 0; i < arrray.GetLength(0); i++)
            {
                T[] rowArray = new T[arrray.GetLength(1)];

                for (int j = 0; j < arrray.GetLength(1); j++)
                {
                    rowArray[j] = arrray[i, j];
                }

                list.Add(rowArray);
            }

            return list;
        }

        #region GroupBy

        /// <summary>
        /// Groups the elements of the sequence using the specified source and key types and expression.
        /// </summary>
        /// <param name="items">The <see cref="IEnumerable"/> whose elements to group.</param>
        /// <param name="groupByExpression">The group by expression.</param>
        /// <param name="sourceType">Type of the source items.</param>
        /// <param name="keyType">Type of the key.</param>
        /// <returns><see cref="IEnumerable"/> of grouped items with secquence of grouped elements and a key.</returns>
        [Browsable(false)]
        internal static IEnumerable GroupBy(this IEnumerable items, LambdaExpression groupByExpression, Type sourceType, Type keyType)
        {
            MethodInfo methodInfo = groupByMethodInfo.MakeGenericMethod(sourceType, keyType);
            IEnumerable result = (IEnumerable)methodInfo.Invoke(null, new object[] { items.AsQueryable(), groupByExpression });

            return result;
        }

        #endregion // GroupBy

        #region ToList

        /// <summary>
        /// Gets the generic method info of <see cref="Enumerable.ToList{TSource}"/>.
        /// </summary>
        /// <param name="sourceType">Type of the generic parameter.</param>
        /// <returns>The generic method info.</returns>
        internal static MethodInfo GetToListMethod(Type sourceType)
        {
            MethodInfo methodInfo = toListMethodInfo.MakeGenericMethod(sourceType);
            return methodInfo;
        }

        /// <summary>
        /// Creates a <see cref="IList{T}"/> using the specified generic method info.
        /// </summary>
        /// <param name="source">The <see cref="IEnumerable"/> to create a <see cref="IList{T}"/> from.</param>
        /// <param name="methodInfo">The generic method info.</param>
        /// <returns>A <see cref="IList{T}"/> that contains elements from the input sequence.</returns>
        internal static IList ToList(this IEnumerable source, MethodInfo methodInfo)
        {
            IList result = (IList)methodInfo.Invoke(null, new object[] { source });
            return result;
        }

        /// <summary>
        /// Creates a <see cref="IList{T}"/> using the specified type of the source items.
        /// </summary>
        /// <param name="source">The first.</param>
        /// <param name="sourceType">Type of the source.</param>
        /// <returns>A <see cref="IList{T}"/> that contains elements from the input sequence.</returns>
        internal static IList ToList(this IEnumerable source, Type sourceType)
        {
            MethodInfo methodInfo = toListMethodInfo.MakeGenericMethod(sourceType);

            IList result = (IList)methodInfo.Invoke(null, new object[] { source });
            return result;
        }

        #endregion // Intersect
    }

    internal static class WeakReferenceExtensions
    {
        #region IList<WeakReference> Extensions

        public static void Add(this IList<WeakReference> list, object item)
        {
            list.Add(new WeakReference(item));
        }

        public static bool Contains(this IList<WeakReference> list, object item)
        {
            for (int i = list.Count - 1; i > -1; i--)
            {
                if (!list[i].IsAlive)
                {
                    list.RemoveAt(i);
                }
                else
                {
                    if (list[i].Target == item)
                    {
                        return true;
                    }
                }
            }

            return false;
        }

        public static bool Remove(this IList<WeakReference> list, object item)
        {
            bool itemFound = false;
            for (int i = list.Count - 1; i > -1; i--)
            {
                if (!itemFound)
                {
                    itemFound = list[i].Target == item;
                }

                if (!list[i].IsAlive || list[i].Target == item)
                {
                    list.RemoveAt(i);
                }
            }

            return itemFound;
        }

        public static IEnumerable<T> GetItems<T>(this IList<WeakReference> list)
        {
            IList<T> items = new List<T>();
            for (int i = list.Count - 1; i > -1; i--)
            {
                if (list[i].Target == null)
                {
                    list.RemoveAt(i);
                }
                else
                {
                    items.Add((T)list[i].Target);
                }
            }

            return items;
        }

        #endregion // IList<WeakReference> Extensions

        #region IDictionary<WeakReference, IList<WeakReference>> Extensions

        public static void Add(this Dictionary<WeakReference, IList<WeakReference>> list, UIElement key, IList<UIElement> value)
        {
            List<WeakReference> weakReferences = new List<WeakReference>();
            foreach (UIElement uiElement in value)
            {
                weakReferences.Add(new WeakReference(uiElement));
            }

            list.Add(new WeakReference(key), weakReferences);
        }

        public static void Remove(this Dictionary<WeakReference, IList<WeakReference>> list, UIElement key)
        {
            IList<WeakReference> keys = list.Keys.ToList();

            for (int i = keys.Count - 1; i > -1; i--)
            {
                if (keys[i].Target == null || keys[i].Target == key)
                {
                    list.Remove(keys[i]);
                }
            }
        }

        public static bool ContainsKey(this Dictionary<WeakReference, IList<WeakReference>> list, UIElement key)
        {
            IList<WeakReference> keys = list.Keys.ToList();

            for (int i = keys.Count - 1; i > -1; i--)
            {
                if (keys[i].Target == null)
                {
                    list.Remove(keys[i]);
                }
                else
                {
                    if (keys[i].Target == key)
                    {
                        return true;
                    }
                }
            }

            return false;
        }

        public static bool TryGetValue(this Dictionary<WeakReference, IList<WeakReference>> list, UIElement key, out IList<WeakReference> items)
        {
            items = null;
            IList<WeakReference> keys = list.Keys.ToList();

            for (int i = keys.Count - 1; i > -1; i--)
            {
                if (keys[i].Target == null)
                {
                    list.Remove(keys[i]);
                }
                else
                {
                    if (keys[i].Target == key)
                    {
                        items = list[keys[i]];
                        if (items != null)
                        {
                            return true;
                        }
                    }
                }
            }

            return false;
        }

        #endregion // IDictionary<WeakReference, IList<WeakReference>> Extensions
    }
}