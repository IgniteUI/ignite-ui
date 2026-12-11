using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Represents a MDX set.
    /// </summary>
    public class MdxSet : IMdxSet
    {
        private IList<IMdxElement> _elementsList;
        private ReadOnlyCollection<IMdxElement> _elements;
        private bool _isExpressionReady;
        private string _expression;

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxSet"/> class.
        /// </summary>
        public MdxSet() : this(new MdxSetSettings())            
        {
            this._elementsList = new List<IMdxElement>();
            this._elements = new ReadOnlyCollection<IMdxElement>(this._elementsList);
            this.IsEnabled = true;
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxSet"/> class.
        /// </summary>
        public MdxSet(MdxSetSettings mdxSettings)
        {
            this._elementsList = new List<IMdxElement>();
            this._elements = new ReadOnlyCollection<IMdxElement>(this._elementsList);
            this.IsEnabled = true;
            this.MdxSettings = mdxSettings != null ? mdxSettings : new MdxSetSettings();
        }

        /// <summary>
        /// Gets or sets the MDX settings used when the <see cref="MdxExpression"/> of this set is generated.
        /// </summary>
        /// <value>The MDX settings.</value>
        public MdxSetSettings MdxSettings
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets a value indicating whether this MDX is enabled. When the set is disabled it will cause no affect over the final query.
        /// </summary>
        /// <value>
        /// 	<c>true</c> if this instance is enabled; otherwise, <c>false</c>.
        /// </value>
        public bool IsEnabled
        {
            get;
            set;
        }

        /// <summary>
        /// Gets a collection of all MDX elements particiapting in this MDX set.
        /// </summary>
        public ReadOnlyCollection<IMdxElement> Elements
        {
            get
            {
                return this._elements;
            }
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <value></value>
        public string MdxExpression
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
        /// Adds <see cref="IMdxElement"/> to this set.
        /// </summary>
        /// <param name="mdxElement">The MDX element to add.</param>
        public void AddElement(IMdxElement mdxElement)
        {
            if (this.SupportsElementType(mdxElement))
            {
                this._elementsList.Add(mdxElement);
                this._isExpressionReady = false;
            }
        }

        /// <summary>
        /// Gets list of all MDX elements included in the MDX set which this instance describes.
        /// </summary>
        /// <returns>
        /// List of all MDX elements included in this MDX set.
        /// </returns>
        public IEnumerable<IMdxElement> GetMdxElements()
        {
            IEnumerator<IMdxElement> e = this._elementsList.GetEnumerator();
            while (e.MoveNext())
            {
                yield return e.Current;
            }
            //return this._elementsList.AsEnumerable();
        }

        /// <summary>
        /// Called in order to determine if given type of element is supported and recognizable by this MDX set.
        /// </summary>
        /// <param name="mdxElement">The MDX element to verify.</param>
        /// <returns><c>true</c> if the element can be successfully translated bty this MDX set into the context of MDX, otherwise <c>false</c></returns>
        public virtual bool SupportsElementType(IMdxElement mdxElement)
        {
            switch (mdxElement.ElementType)
            {
                case MdxElementType.MemberTree:
                case MdxElementType.Member:
                case MdxElementType.Calculated:
                case MdxElementType.Collection:
                    return true;
            }

            // when mdx element type is MdxElementType.UserDefined
            // the user must inherit MdxSet and should provide its own implementation
            return false;
        }

        /// <summary>
        /// Gets the MDX expression.
        /// </summary>
        /// <returns></returns>
        protected virtual string GetMdxExpression()
        {
            System.Diagnostics.Debug.Assert(this.Elements.Count > 0, "MdxSet.Elements collection is empty.");
            StringBuilder stringBuilder = new StringBuilder();

            IMdxElement topElement = this.Elements[0];
            this.AddElementExpression(stringBuilder, topElement);

            for (int i = 1; i < this.Elements.Count; i++)
            {
                stringBuilder.Insert(0, "CrossJoin(");
                stringBuilder.Insert(10, Environment.NewLine);
                stringBuilder.Append(",");
                stringBuilder.Append(Environment.NewLine);

                IMdxElement mdxElement = this.Elements[i];
                this.AddElementExpression(stringBuilder, mdxElement);

                stringBuilder.Append(")");
            }

            return stringBuilder.ToString();
        }

        /// <summary>
        /// Adds the given element's MDX expression to set's expression.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="mdxElement">The MDX element.</param>
        protected virtual void AddElementExpression(StringBuilder stringBuilder, IMdxElement mdxElement)
        {
            StringBuilder partBuilder = new StringBuilder();
            switch (mdxElement.ElementType)
            {
                case MdxElementType.Calculated:
                    MdxSingleElement mdxCalculatedElement = (MdxSingleElement)mdxElement;
                    string memberUniqueName = mdxCalculatedElement.ElementUniqueName;
                    //System.Diagnostics.Debug.Assert(!string.IsNullOrEmpty(memberAlias), string.Format("No cache found for calculated member: {0}", mdxCalculatedElement.CalculatedMember.UniqueName));

                    partBuilder.Append("{");
                    partBuilder.Append(memberUniqueName);
                    partBuilder.Append("}");
                    break;

                case MdxElementType.Member:
                    partBuilder.Append("{");
                    partBuilder.Append(mdxElement.MdxExpression);
                    partBuilder.Append("}");
                    break;

                case MdxElementType.Collection:
                case MdxElementType.MemberTree:
                    partBuilder.Append(mdxElement.MdxExpression);
                    break;
            }

            if (mdxElement is MdxLevelMembersElement ||
                mdxElement is MdxChildrenCollectionElement)
            {
                this.AddCalculatedMembers(partBuilder, mdxElement);                
            }

            switch (mdxElement.ElementType)
            {
                case MdxElementType.MemberTree:
                case MdxElementType.Member:
                    this.AddVisualTotals(partBuilder, mdxElement);

                    break;
            }

            stringBuilder.Append(partBuilder);
        }

        /// <summary>
        /// Wrapps this set expression with <c>VisualTotals</c> method.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="mdxElement">The MDX element.</param>
        protected virtual void AddVisualTotals(StringBuilder stringBuilder, IMdxElement mdxElement)
        {
        }

        /// <summary>
        /// Wrapps this set expression with <c>AddCalculatedMembers</c> method.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="mdxElement">The MDX element.</param>
        protected virtual void AddCalculatedMembers(StringBuilder stringBuilder, IMdxElement mdxElement)
        {
            if (this.MdxSettings.AddCalculatedMembers)
            {
                stringBuilder.Insert(0, "AddCalculatedMembers(");
                stringBuilder.Append(")");
            }
        }


        /// <summary>
        /// Creates a clone of this instance with all its MDX elemetns.
        /// </summary>
        /// <returns>
        /// A new object that is a copy of this instance.
        /// </returns>
        public IMdxSet Clone()
        {
            MdxSet set = new MdxSet(this.MdxSettings);
            foreach (IMdxElement mdxElement in this.Elements)
            {
                set.AddElement(mdxElement);
            }

            return set;
        }
    }
}