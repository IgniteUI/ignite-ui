using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Base class for collection of <see cref="IMdxElement"/> items.
    /// </summary>
    public class MdxElementCollectionElement : IMdxCollectionElement
    {
        private IList<IMdxElement> _collectionElementsList;
        private bool _isExpressionReady;
        private string _expression;
        private string[] _wrapExpressionWithBrackets;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxElementCollectionElement"/> class.
        /// </summary>
        public MdxElementCollectionElement()
        {
            this._collectionElementsList = new List<IMdxElement>();
            this.CollectionElements = new ReadOnlyCollection<IMdxElement>(this._collectionElementsList);
        }

        /// <summary>
        /// Gets or sets the array with two string symbols which represents the open and the close brackets. 
        /// By default if there is more than item in the <see cref="CollectionElements"/> then when the MDX is evaluated 
        /// the whole MDX is wraped with curly brackets '{' and '}'.
        /// </summary>
        public string[] WrapExpressionWithBrackets
        {
            get
            {
                return this._wrapExpressionWithBrackets;
            }

            set
            {
                if (this._wrapExpressionWithBrackets != value)
                {
                    this._isExpressionReady = false;
                    this._wrapExpressionWithBrackets = value;
                }
            }
        }

        /// <summary>
        /// Gets the collection of the <see cref="IMdxElement"/> items.
        /// </summary>
        /// <value>The collection elements.</value>
        public ReadOnlyCollection<IMdxElement> CollectionElements
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets the type of the MDX element.
        /// </summary>
        public MdxElementType ElementType
        {
            get { return MdxElementType.Collection; }
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <value></value>
        public virtual string MdxExpression
        {
            get
            {
                if (!this._isExpressionReady)
                {
                    this._expression = this.GetMdxExpression();
                    this._isExpressionReady = true;
                }

                return this._expression;
            }
        }

        /// <summary>
        /// Rebuilds the MDX expression.
        /// </summary>
        public void RebuildExpression()
        {
            this._expression = this.GetMdxExpression();
            this._isExpressionReady = true;
        }

        /// <summary>
        /// Adds <see cref="IMdxElement"/> item to collection.
        /// </summary>
        /// <param name="mdxElement">The MDX element to add.</param>
        public void AddElement(IMdxElement mdxElement)
        {
            this._collectionElementsList.Add(mdxElement);
            if (this.CollectionElements.Count > 1)
            {
                this.WrapExpressionWithBrackets = new string[] { "{", "}" };
            }

            this._isExpressionReady = false;
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <returns></returns>
        private string GetMdxExpression()
        {
            if (this.CollectionElements.Count == 0)
            {
                return string.Empty;
            }

            StringBuilder stringBuilder = new StringBuilder();

            bool addComma = false;
            foreach (IMdxElement filterElementItem in this.CollectionElements)
            {
                if (addComma)
                {
                    stringBuilder.Append(",");
                    stringBuilder.Append(Environment.NewLine);
                }

                stringBuilder.Append(filterElementItem.MdxExpression);
                addComma = true;
            }

            if (this.WrapExpressionWithBrackets != null && this.WrapExpressionWithBrackets.Length == 2)
            {
                stringBuilder.Insert(0, this.WrapExpressionWithBrackets[0]);
                stringBuilder.Append(this.WrapExpressionWithBrackets[1]);
            }

            return stringBuilder.ToString();
        }
    }
}