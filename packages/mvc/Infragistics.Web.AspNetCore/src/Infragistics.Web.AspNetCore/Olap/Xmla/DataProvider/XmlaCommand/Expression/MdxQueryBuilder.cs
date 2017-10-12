using System;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// 
    /// </summary>
    public class MdxQueryBuilder
    {
        private MdxSettings _mdxSettings;

        #region Constructors

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxQueryBuilder"/> class.
        /// </summary>
        public MdxQueryBuilder() :
            this(new MdxSettings())
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxQueryBuilder"/> class.
        /// </summary>
        /// <param name="settings">The settings instance which this builder works with.</param>
        public MdxQueryBuilder(MdxSettings settings)
        {
            this.MdxSettings = settings;
        }

        #endregion // Constructors

        #region Properties

        /// <summary>
        /// Gets or sets the MDX settings which this builder works with..
        /// </summary>
        /// <value>The MDX settings.</value>
        public MdxSettings MdxSettings
        {
            get
            {
                if (this._mdxSettings == null)
                {
                    this._mdxSettings = new MdxSettings();
                }

                return this._mdxSettings;
            }

            set
            {
                this._mdxSettings = value;
            }
        }

        #endregion // Properties

        #region Methods

        #region Public Methods

        /// <summary>
        /// Builds the MDX query for the specified MDX parts.
        /// </summary>
        /// <param name="mdxColumnsAxis">The MDX columns axis.</param>
        /// <param name="mdxRowsAxis">The MDX rows axis.</param>
        /// <param name="mdxSlicerAxis">The MDX slicer axis.</param>
        /// <param name="calculatedMembersCache">The calculated members cache.</param>
        /// <param name="cubeName">Name of the cube.</param>
        /// <returns></returns>
        public virtual string BuildMdxQuery(IMdxAxis mdxColumnsAxis, IMdxAxis mdxRowsAxis, IMdxAxis mdxSlicerAxis, MdxCalculatedMembersCache calculatedMembersCache, string cubeName)
        {
            IMdxFilterInfo filterInfo = (IMdxFilterInfo)mdxSlicerAxis;

            string withRegion = this.GetCalculatedMembers(mdxColumnsAxis, mdxRowsAxis, filterInfo, calculatedMembersCache);
            string where = this.GetWhereClause(filterInfo);
            string from = this.GetFromClause(filterInfo, cubeName);

            StringBuilder stringBuilder = new StringBuilder();
            if (!string.IsNullOrEmpty(withRegion))
            {
                stringBuilder.Append(string.Concat("WITH", Environment.NewLine));
            }

            stringBuilder.Append(withRegion);
            stringBuilder.Append("SELECT");
            stringBuilder.Append(Environment.NewLine);

            if (mdxColumnsAxis != null)
            {
                stringBuilder.Append(mdxColumnsAxis.MdxExpression);
            }

            if (mdxRowsAxis != null)
            {
                if (mdxColumnsAxis == null)
                {
                    mdxRowsAxis.AxisIndex = 0;
                }
                else
                {
                    stringBuilder.Append(string.Concat(",", Environment.NewLine));
                }

                stringBuilder.Append(mdxRowsAxis.MdxExpression);
            }

            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append(from);

            if (!string.IsNullOrEmpty(where))
            {
                stringBuilder.Append(Environment.NewLine);
                stringBuilder.Append(where);
            }

            string query = stringBuilder.ToString();
            return query;
        }

        #endregion // Public Methods

        #region Protected Methods


        /// <summary>
        /// Gets the region which contains the definitions of all calculated members.
        /// </summary>
        /// <param name="mdxColumnsAxis">The MDX columns axis.</param>
        /// <param name="mdxRowsAxis">The MDX rows axis.</param>
        /// <param name="filterInfo">The filter info.</param>
        /// <param name="calculatedMembersCache">The calculated members cache.</param>
        /// <returns></returns>
        protected virtual string GetCalculatedMembers(IMdxAxis mdxColumnsAxis, IMdxAxis mdxRowsAxis, IMdxFilterInfo filterInfo, MdxCalculatedMembersCache calculatedMembersCache)
        {
            return MdxCalculatedMembersCache.GetCalculatedMembers(calculatedMembersCache);
        }

        /// <summary>
        /// Gets SELECT FROM regions of MDX query.
        /// </summary>
        /// <param name="filterInfo">The filter info.</param>
        /// <param name="cubeName">Name of the cube.</param>
        /// <returns></returns>
        protected virtual string GetFromClause(IMdxFilterInfo filterInfo, string cubeName)
        {
            string fromClause = string.Concat("FROM ", "[", cubeName, "]");
            IMdxExtendedFilterInfo extendedFilterInfo = filterInfo as IMdxExtendedFilterInfo;
            fromClause = this.GetFilterFromClause(fromClause, filterInfo.FiltersFilter);
            if (filterInfo.ColumnsFilter != null)
            {
                fromClause = this.GetFilterFromClause(fromClause, filterInfo.ColumnsFilter, filterInfo.RowsFilter);
            }
            else
            {
                fromClause = this.GetFilterFromClause(fromClause, filterInfo.RowsFilter);
            }

            if (extendedFilterInfo != null)
            {
                fromClause = this.GetExtendedFilterInfoFromClause(fromClause, extendedFilterInfo);
            }

            return fromClause;
        }

        /// <summary>
        /// Gets the extended SELECT FROM region of MDX query.
        /// </summary>
        /// <param name="fromClause">THe existing FROM clause.</param>
        /// <param name="extendedFilterInfo">The extended filter info provider object.</param>
        /// <returns></returns>
        protected virtual string GetExtendedFilterInfoFromClause(string fromClause, IMdxExtendedFilterInfo extendedFilterInfo)
        {
            if (extendedFilterInfo.FilterElements != null &&
                extendedFilterInfo.FilterElements.Count > 0)
            {
                foreach (IMdxElement filterElement in extendedFilterInfo.FilterElements)
                {
                    StringBuilder stringBuilder = new StringBuilder();

                    stringBuilder.Insert(0, string.Concat("FROM", Environment.NewLine, "(", Environment.NewLine, "SELECT", Environment.NewLine));

                    stringBuilder.Append(string.Concat(filterElement.MdxExpression, " ON COLUMNS", Environment.NewLine));
                    stringBuilder.Append(fromClause);
                    stringBuilder.Append(this.GetWhereClause(extendedFilterInfo));
                    stringBuilder.Append(string.Concat(")", Environment.NewLine));
                    fromClause = stringBuilder.ToString();
                }
            }

            return fromClause;
        }

        /// <summary>
        /// Gets the SELECT FROM region of MDX query.
        /// </summary>
        /// <param name="fromClause">From clause.</param>
        /// <param name="filterInfo1">The filter info1.</param>
        /// <param name="filterInfo2">The filter info2.</param>
        /// <returns></returns>
        protected virtual string GetFilterFromClause(string fromClause, IAxisFilterElement filterInfo1, IAxisFilterElement filterInfo2 = null)
        {
            if (filterInfo1 == null ||
                filterInfo1.FilterCollection.Count == 0)
            {
                return fromClause;
            }

            StringBuilder stringBuilder = new StringBuilder();
            stringBuilder.Append("FROM");
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append("(");
            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append("SELECT");
            stringBuilder.Append(Environment.NewLine);

            stringBuilder.Append(filterInfo1.MdxExpression);
            stringBuilder.Append(" ON COLUMNS");

            if (filterInfo2 != null &&
                filterInfo2.FilterCollection.Count > 0)
            {
                stringBuilder.Append(Environment.NewLine);
                stringBuilder.Append(", ");
                stringBuilder.Append(filterInfo2.MdxExpression);
                stringBuilder.Append(" ON ROWS");
            }

            stringBuilder.Append(Environment.NewLine);
            stringBuilder.Append(fromClause);
            stringBuilder.Append(Environment.NewLine);

            stringBuilder.Append(")");

            return stringBuilder.ToString();
        }

        /// <summary>
        /// Gets the WHERE region of MDX query.
        /// </summary>
        /// <param name="filterInfo">The filter info provider object.</param>
        /// <returns></returns>
        protected virtual string GetWhereClause(IMdxFilterInfo filterInfo)
        {
            MdxElementCollectionElement whereClauseCollection = new MdxElementCollectionElement();

            if (filterInfo.MeasureFilter != null && filterInfo.MeasureFilter.SingleFilterElements.Count == 1)
            {
                whereClauseCollection.AddElement(filterInfo.MeasureFilter.SingleFilterElements[0]);
            }

            // TFS 126863
            // no filters should be applied to where clause.
            // put any filter within related subquery
            if (filterInfo.FiltersFilter != null)
            {
                foreach (IMdxElement singleFilterElement in filterInfo.FiltersFilter.SingleFilterElements)
                {
                    whereClauseCollection.AddElement(singleFilterElement);
                }
            }

            if (whereClauseCollection.CollectionElements.Count == 0)
            {
                return string.Empty;
            }

            whereClauseCollection.WrapExpressionWithBrackets = new string[] { "(", ")" };
            return string.Concat("WHERE ", whereClauseCollection.MdxExpression);
        }

        #endregion // Protected Methods

        #endregion // Methods
    }
}