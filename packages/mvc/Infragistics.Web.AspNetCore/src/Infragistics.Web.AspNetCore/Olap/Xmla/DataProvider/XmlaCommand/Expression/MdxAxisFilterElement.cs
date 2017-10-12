using System.Collections.Generic;
using System.Collections.ObjectModel;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an information about the filters applied to given axis.
    /// </summary>
    public class MdxAxisFilterElement : IAxisFilterElement
    {
        private MdxElementCollectionElement _filterCollection;
        private IList<IMdxElement> _singleFilterElements;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxAxisFilterElement"/> class.
        /// </summary>
        public MdxAxisFilterElement()
        {
            this._singleFilterElements = new List<IMdxElement>();
            this.SingleFilterElements = new ReadOnlyCollection<IMdxElement>(this._singleFilterElements);
            this._filterCollection = new MdxElementCollectionElement();
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <value></value>
        public virtual string MdxExpression
        {
            get
            {
                if (this._filterCollection.CollectionElements.Count > 1)
                {
                    this._filterCollection.WrapExpressionWithBrackets = new string[] { "(", ")" };
                }

                return this._filterCollection.MdxExpression;
            }
        }

        /// <summary>
        /// Gets the single filter elements. These elements could be included to the WHERE clause when the MDX query is composed.
        /// </summary>
        public ReadOnlyCollection<IMdxElement> SingleFilterElements
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets a collection of all particiapting filter items. When MDX query is composed these elements have to be used as base for creation of a nested subquery (supported by SSAS) or 
        /// as base for creation of a calculated members which have to be included in WHERE clause. 
        /// </summary>
        public ReadOnlyCollection<IMdxElement> FilterCollection
        {
            get
            {
                return this._filterCollection.CollectionElements;
            }
        }

        /// <summary>
        /// Rebuilds the MDX expression.
        /// </summary>
        public void RebuildExpression()
        {
            this._filterCollection.RebuildExpression();
        }

        /// <summary>
        /// Adds a collection of existing filters.
        /// </summary>
        /// <param name="filterCollection">Collection of <see cref="IMdxElement"/> items participating in the filter.</param>
        /// <param name="addToSingleCollection">if set to <c>true</c> the collection with the filter items is added to the collection of <see cref="SingleFilterElements"/> regardless the count of its elements.</param>
        public void AddFilterPart(IMdxCollectionElement filterCollection, bool addToSingleCollection = true)
        {
            if (filterCollection.CollectionElements.Count > 0)
            {
                if (filterCollection.CollectionElements.Count == 1 && addToSingleCollection)
                {
                    this._singleFilterElements.Add(filterCollection.CollectionElements[0]);
                    return;
                }

                this._filterCollection.AddElement(filterCollection);
            }
        }

        /// <summary>
        /// Gets the type of the MDX element.
        /// </summary>
        public MdxElementType ElementType
        {
            get { return MdxElementType.Filter; }
        }
    }
}