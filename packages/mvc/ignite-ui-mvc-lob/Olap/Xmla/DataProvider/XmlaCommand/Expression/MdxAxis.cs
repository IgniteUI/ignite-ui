using System;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Text;

namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Represents a MDX axis.
    /// </summary>
    public class MdxAxis : IMdxAxis
    {
        private IList<IMdxSet> _setsList;
        private ReadOnlyCollection<IMdxSet> _sets;
        private bool _isExpressionReady;
        private string _expression;
        private int _axisIndex;
        private readonly string[] _axisNames = new string[] { "COLUMNS", "ROWS", "PAGES" };        

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxAxis"/> class.
        /// </summary>
        /// <param name="axisIndex">Index of the axis.</param>
        public MdxAxis(int axisIndex)
            : this(axisIndex, new MdxDimensionAxisSettings())
        {
        }

        /// <summary>
        /// Initializes a new instance of the <see cref="MdxAxis"/> class.
        /// </summary>
        /// <param name="axisIndex">Index of the axis.</param>
        /// <param name="settings">The MDX settings used when the <see cref="MdxExpression"/> of this axis is generated.</param>
        public MdxAxis(int axisIndex, MdxAxisSettings settings)
        {
            this.AxisIndex = axisIndex;
            this.MdxSettings = settings != null ? settings : new MdxDimensionAxisSettings();

            this._setsList = new List<IMdxSet>();
            this._sets = new ReadOnlyCollection<IMdxSet>(this._setsList);
        }

        /// <summary>
        /// Gets or sets the index of this axis.
        /// </summary>
        /// <value>The index of the axis.</value>
        public int AxisIndex
        {
            get
            {
                return this._axisIndex;
            }

            set
            {
                if (this._axisIndex != value)
                {
                    this._axisIndex = value;
                    this._isExpressionReady = false;
                }
            }
        }

        /// <summary>
        /// Gets or sets the MDX settings used when the <see cref="MdxExpression"/> of this axis is generated.
        /// </summary>
        public MdxAxisSettings MdxSettings
        {
            get;
            set;
        }

        /// <summary>
        /// Gets the settings applied to MDX dimension axis.
        /// </summary>
        protected MdxDimensionAxisSettings MdxDimensionAxisSettings
        {
            get { return this.MdxSettings as MdxDimensionAxisSettings; }
        }

        /// <summary>
        /// Gets the sets of this axis.
        /// </summary>
        /// <value>The sets.</value>
        public ReadOnlyCollection<IMdxSet> Sets
        {
            get
            {
                return this._sets;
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
        /// Gets list of all <see cref="IMdxSet"/> elements included in the MDX axis which this instance describes.
        /// </summary>
        /// <returns></returns>
        public IEnumerable<IMdxSet> GetMdxSets()
        {
            IEnumerator<IMdxSet> e = this._sets.GetEnumerator();
            while (e.MoveNext())
            {
                yield return e.Current;
            }
            //return this._sets.AsEnumerable();
        }

        /// <summary>
        /// Adds a <see cref="IMdxSet"/> to this axis.
        /// </summary>
        /// <param name="mdxSet"></param>
        public void AddSet(IMdxSet mdxSet)
        {
            this._setsList.Add(mdxSet);
            this._isExpressionReady = false;
        }

        /// <summary>
        /// Gets the MDX expression of this axis.
        /// </summary>
        /// <returns></returns>
        protected virtual string GetMdxExpression()
        {
            StringBuilder stringBuilder = new StringBuilder();
            bool addComma = false;

            foreach (IMdxSet mdxSet in this.Sets)
            {
                if (!mdxSet.IsEnabled)
                {
                    continue;
                }

                if (addComma)
                {
                    stringBuilder.Append(",");
                    stringBuilder.Append(Environment.NewLine);
                }

                stringBuilder.Append(mdxSet.MdxExpression);

                addComma = true;
            }

            if (this.Sets.Count > 1)
            {
                stringBuilder.Insert(0, "{");
                stringBuilder.Append("}");
            }

            this.AddDisctinct(stringBuilder, this.MdxDimensionAxisSettings);
            //this.AddCalculatedMembers(stringBuilder, settings);
            this.AddNonEmpty(stringBuilder, this.MdxDimensionAxisSettings);
            this.AddDimensionProperties(stringBuilder, this.MdxDimensionAxisSettings);
            this.AddAxisName(stringBuilder);

            return stringBuilder.ToString();
        }

        /// <summary>
        /// Wrapps this axis' expression with <c>Distinct</c> method.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="settings">The settings.</param>
        protected void AddDisctinct(StringBuilder stringBuilder, MdxDimensionAxisSettings settings)
        {
            if (settings.Distinct)
            {
                stringBuilder.Insert(0, "Distinct(");
                stringBuilder.Append(")");
            }
        }

        /// <summary>
        /// Adds the <c>NON EMPTY</c> clause for this axis.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="settings">The settings.</param>
        protected void AddNonEmpty(StringBuilder stringBuilder, MdxDimensionAxisSettings settings)
        {
            if (settings.NonEmpty)
            {
                stringBuilder.Insert(0, Environment.NewLine);
                stringBuilder.Insert(0, "NON EMPTY");
            }
        }

        /// <summary>
        /// Adds the <c>DIMENSION PROPERTIES</c> clause for this axis.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        /// <param name="settings">The settings.</param>
        protected void AddDimensionProperties(StringBuilder stringBuilder, MdxDimensionAxisSettings settings)
        {
            if (settings.AddDimensionProperties)
            {
                stringBuilder.Append(Environment.NewLine);
                stringBuilder.Append("DIMENSION PROPERTIES");

                IList<string> properties = settings.DimensionProperties;

                bool addComma = false;
                foreach (string property in properties)
                {
                    stringBuilder.Append(Environment.NewLine);

                    if (addComma)
                    {
                        stringBuilder.Append(",");
                    }

                    stringBuilder.Append(property);
                    addComma = true;
                }
            }
        }

        /// <summary>
        /// Adds the name of the axis to this axis' expression.
        /// </summary>
        /// <param name="stringBuilder">The string builder.</param>
        protected void AddAxisName(StringBuilder stringBuilder)
        {
            if (this.AxisIndex < 2)
            {
                stringBuilder.Append(Environment.NewLine);
                stringBuilder.Append(string.Concat("ON ", this._axisNames[this.AxisIndex]));
            }
        }
    }
}