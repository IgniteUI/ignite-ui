using System.Collections.Generic;

namespace Infragistics.Olap
{
    /// <summary>
    /// Provide grouping for collections where item should be unique for all of the collections of the group.
    /// </summary>
    /// <typeparam name="T">Type of the collections that this group organize.</typeparam>
    public class UniqueItemsCollectionsGroup<T>
    {
        #region Members

        private List<T> _collections;

        #endregion // Members

        #region Properties

        #region Collections

        /// <summary>
        /// Gets the list 
        /// </summary>
        public List<T> Collections
        {
            get
            {
                if (this._collections == null)
                {
                    this._collections = new List<T>();
                }

                return this._collections;
            }
        }

        #endregion // Collections

        #endregion // Properties
    }
}
