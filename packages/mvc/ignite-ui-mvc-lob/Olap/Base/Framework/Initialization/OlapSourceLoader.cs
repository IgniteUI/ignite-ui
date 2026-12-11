using System;
using System.Collections.Generic;
using System.Diagnostics;
using Infragistics.Olap.Core.Data;

#if TINYCLR
using System.IGLinq;
using System.ThreadingTasks;
#else
using System.Linq;
using System.Threading;
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif

    internal class DataSourceBaseOptions
    {

        public string Cube { get; set; }

        public string MeasureGroup { get; set; }

        public string Measures { get; set; }

        public string Filters { get; set; }

        public string Columns { get; set; }

        public string Rows { get; set; }

    }

    internal static class SourceInitHelper
    {
        public static IList<AxisElement> InitAxis(string initString)
        {
            if (string.IsNullOrEmpty(initString))
            {
                return null;
            }

            AxisDefinitionParser columnsParser = new AxisDefinitionParser(initString);
            IList<AxisElement> axisElements = columnsParser.Parse();

            if (axisElements.Count > 0)
            {
                IList<string> lookupNames = new List<string>();
                foreach (var columnDefinition in axisElements)
                {
                    lookupNames.Add(columnDefinition.Name);
                }
            }

            return axisElements;
        }
    }

    internal class AxisDefinitionParser
    {
        private const string ElementBegin = "[";
        private const string ElementEnd = "]";
        private const string FilterGroupBegin = "{";
        private const string FilterGroupEnd = "}";
        private const string ElementSeparator = ",";

        public AxisDefinitionParser(string initString)
        {
            this.Position = -1;
            this.InitString = initString;
        }

        public bool IsFilter { get; private set; }
        public string ElementName { get; private set; }
        public int Position { get; private set; }
        public string InitString { get; private set; }

        public bool ReadNextElement()
        {
            if (this.Position == this.InitString.Length - 1)
            {
                return false;
            }

            int elementBeginIndex = -1;
            int elementEndIndex = -1;
            bool terminationElementFound = false;

            while (this.Position + 1 < this.InitString.Length)
            {
                // set position to read index
                this.Position = this.Position + 1;
                string value = this.InitString.Substring(this.Position, 1);

                switch (value)
                {
                    case ElementBegin:
                        if (elementBeginIndex == -1)
                        {
                            elementBeginIndex = this.Position;
                        }
                        break;

                    case ElementEnd:
                        elementEndIndex = this.Position;

                        // wait for the next filter-group or next element start
                        while (this.Position + 1 < this.InitString.Length)
                        {
                            value = this.InitString.Substring(this.Position + 1, 1);
                            switch (value)
                            {
                                case ElementEnd:
                                    elementEndIndex = this.Position + 1;
                                    break;

                                case ElementSeparator:
                                    if (ElementEnd == this.InitString.Substring(this.Position, 1))
                                    {
                                        terminationElementFound = true;
                                    }

                                    break;
                                case FilterGroupBegin:
                                case FilterGroupEnd:
                                    terminationElementFound = true;
                                    break;
                            }

                            if (terminationElementFound)
                            {
                                break;
                            }

                            this.Position = this.Position + 1;
                        }

                        terminationElementFound = true;
                        break;

                    case ElementSeparator:
                        terminationElementFound = true;
                        break;

                    case FilterGroupBegin:
                        this.IsFilter = true;
                        break;

                    case FilterGroupEnd:
                        Debug.Assert(this.IsFilter);
                        terminationElementFound = true;
                        this.IsFilter = false;
                        break;
                }

                if (terminationElementFound)
                {
                    terminationElementFound = false;
                    if (elementBeginIndex > -1 && elementEndIndex > -1)
                    {
                        break;
                    }
                }
            }

            if (this.Position == this.InitString.Length - 1)
            {
                if (elementEndIndex == -1 || elementBeginIndex == -1)
                    return false;
            }

            string elementValue = this.InitString.Substring(elementBeginIndex, elementEndIndex - elementBeginIndex + 1).Trim();
            this.ElementName = elementValue;
            return true;
        }

        public IList<AxisElement> Parse()
        {
            IList<AxisElement> elementValues = new List<AxisElement>();
            IList<string> filterValues = null;
            while (this.ReadNextElement())
            {
                if (!this.IsFilter)
                {
                    filterValues = new ArrayListCollection<string>();
                    AxisElement axisElement = new AxisElement(this.ElementName, filterValues);
                    elementValues.Add(axisElement);
                }
                else if (filterValues != null)
                {
                    filterValues.Add(this.ElementName);
                }
            }

            return elementValues;
        }
    }

    internal enum CoreOlapElementType
    {
        Catalog,
        Cube,
        Dimension,
        Hierarchy,
        Level,
        Member,
        Measure,
        MeasureList
    }

    internal class CoreOlapElementParseResult
    {
        public CoreOlapElementType ElementType { get; private set; }
        public string ElementName { get; private set; }
    }

    internal class CoreOlapElementParser
    {
        private const string ElementBegin = "[";
        private const string ElementEnd = "]";
        private const string ElementSeparator = ".";
        private const string MemberNameStart = "&";

        public CoreOlapElementParser(string elementName)
        {
            this.Position = -1;
            this.InitString = elementName;
        }

        public string ElementName { get; private set; }
        public int Position { get; private set; }
        public string InitString { get; private set; }

        public bool ReadNextElement()
        {
            if (this.Position == this.InitString.Length - 1)
            {
                return false;
            }

            int elementBeginIndex = -1;
            int elementEndIndex = -1;
            bool terminationElementFound = false;

            while (this.Position + 1 < this.InitString.Length)
            {
                // set position to read index
                this.Position = this.Position + 1;
                string value = this.InitString.Substring(this.Position, 1);

                switch (value)
                {
                    case ElementBegin:
                        if (elementBeginIndex == -1)
                        {
                            elementBeginIndex = this.Position;
                        }
                        break;

                    case ElementEnd:
                        elementEndIndex = this.Position;

                        // wait for the next filter-group or next element start
                        while (this.Position + 1 < this.InitString.Length)
                        {
                            value = this.InitString.Substring(this.Position + 1, 1);
                            switch (value)
                            {
                                case ElementEnd:
                                    elementEndIndex = this.Position + 1;
                                    break;

                                case ElementSeparator:
                                    terminationElementFound = true;
                                    break;
                            }

                            if (terminationElementFound)
                            {
                                break;
                            }

                            this.Position = this.Position + 1;
                        }
                        break;

                    case ElementSeparator:
                        terminationElementFound = true;
                        break;
                }

                if (terminationElementFound)
                {
                    terminationElementFound = false;
                    if (elementBeginIndex > -1 && elementEndIndex > -1)
                    {
                        break;
                    }
                }
            }

            if (this.Position == this.InitString.Length - 1)
            {
                if (elementEndIndex == -1 || elementBeginIndex == -1)
                    return false;
            }

            string elementValue = this.InitString.Substring(elementBeginIndex, elementEndIndex - elementBeginIndex + 1).Trim();
            this.ElementName = elementValue;
            return true;
        }

        public IList<string> GetPartNames()
        {
            IList<string> elementValues = new List<string>();
            while (this.ReadNextElement())
            {
                elementValues.Add(this.ElementName);
            }

            return elementValues;
        }
    }

#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    internal enum PivotActionStatus
    {        
        Created = 0,
        Queued = 1, 
        Started = 2,
        Canceled = 3,
        Completed = 4
    }

    internal abstract class PivotAction
    {
        protected PivotAction()
        {
            this.Status = PivotActionStatus.Created;
        }

        public void Enqueue()
        {
            this.Status = PivotActionStatus.Queued;
            this.TimeStamp = DateTime.Now;
        }

        //public void Start(Task task, CancellationToken cancellationToken)
        //{
        //    cancellationToken.Register(this.OnActionCancelled);
        //    task.ContinueWith(t => this.OnActionCompleted());
        //    this.Status = PivotActionStatus.Started;
        //}

        protected virtual void OnActionCompleted()
        {
            this.Status = PivotActionStatus.Completed;
        }

        protected virtual void OnActionCancelled()
        {
            this.Status = PivotActionStatus.Canceled;
        }

        public DateTime TimeStamp { get; private set; }
        public PivotActionStatus Status { get; set; }
    }

    internal enum AxisItemsChangeType
    {
        Add,
        Remove
    }

    internal abstract class AxisChangedAction : PivotAction
    {
        protected AxisChangedAction(string axisName)
        {
            this.AxisName = axisName;
        }

        public string AxisName { get; private set; }        
    }

    internal class AxisItemsChangedAction : AxisChangedAction
    {
        public AxisItemsChangedAction(string axisName, ICoreOlapElement olapElement, AxisItemsChangeType changeType, int elementIndex) :
            base(axisName)
        {
            this.OlapElement = olapElement;
            this.ChangeType = changeType;
            this.Index = elementIndex;
        }

        public ICoreOlapElement OlapElement { get; private set; }
        public AxisItemsChangeType ChangeType { get; private set; }
        public int Index { get; private set; }

        public bool IsReversedBy(AxisItemsChangedAction axisChangedAction)
        {
            if (this.AxisName != axisChangedAction.AxisName)
            {
                return false;
            }

            if (this.OlapElement != axisChangedAction.OlapElement)
            {
                return false;
            }

            if (this.Index != axisChangedAction.Index)
            {
                return false;
            }

            return this.ChangeType != axisChangedAction.ChangeType;
        }
    }

    internal enum ExpansionStateChangeType
    {
        Expand,
        Collapse
    }

    internal class ExpansionStateChangedAction : AxisChangedAction
    {
        public ExpansionStateChangedAction(string axisName, ICoreOlapElement olapElement, ExpansionStateChangeType changeType) :
            base(axisName)
        {
            this.OlapElement = olapElement;
            this.ChangeType = changeType;
        }

        public ICoreOlapElement OlapElement { get; private set; }
        public ExpansionStateChangeType ChangeType { get; private set; }

        public bool IsReversedBy(ExpansionStateChangedAction axisChangedAction)
        {
            if (this.AxisName != axisChangedAction.AxisName)
            {
                return false;
            }

            if (this.OlapElement != axisChangedAction.OlapElement)
            {
                return false;
            }

            return this.ChangeType != axisChangedAction.ChangeType;
        }
    }

    internal class PivotActionManager
    {
        
    }
}