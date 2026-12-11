using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Diagnostics;
#if TINYCLR
using System.IGLinq;
#else
using System.Linq;
#endif

namespace Infragistics.Olap.Core.Data
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapResult")]
#endif
#if MVC
    internal class Result
#elif WINFORMS
    /// <summary>
    /// Encapsulates the result of an OLAP query.
    /// </summary>
    public class Result
#else
    internal class Result
#endif
    {
        public bool IsEmpty { get; set; }
        public IList<Axis> Axes { get; set; }
        public IList<Cell> Cells { get; set; }

#if !TINYCLR && !MVC
        public string SourceXml { get; set; }
        public System.Xml.Linq.XNode SourceNode { get; set; }
#endif
    }

#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapResultAxis")]
#endif
#if MVC
    internal class Axis
#elif WINFORMS
    /// <summary>
    /// Encapsulates an axis on a multi-dimensional data source.
    /// </summary>
    public class Axis
#else
    internal class Axis
#endif
    {
        public Axis(IEnumerable<Tuple> tuples, int tupleSize)
        {
            this.Tuples = tuples.ToList();
            this.TupleSize = tupleSize;
#if MVC
            //WORKAROUND: the translator does not parse the precompilation symbols 
            //it just looks for known combinations and treats everything else as false
#else
            this.PositionResolver = new PositionResolver<string, object>(tuples, tupleSize);
#endif
        }

#if MVC
        //WORKAROUND: the translator does not parse the precompilation symbols 
        //it just looks for known combinations and treats everything else as false
#else
        public PositionResolver<string, object> PositionResolver { get; set; }

        public Axis Clone()
        {
            IList<Tuple> tuples = new List<Tuple>();
            foreach (Tuple tuple in this.Tuples)
            {
                tuples.Add(tuple.Clone());
            }

            return new Axis(tuples, this.TupleSize) { Name = this.Name };
        }
#endif
        public string Name { get; set; }
        public int TupleSize { get; private set; }
        public List<Tuple> Tuples { get; private set; }        
    }

#if !MVC
    [DebuggerDisplay("Tuple: {DebuggerDisplay,nq}")]
#endif
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapResultTuple")]
#endif
#if MVC
    internal class Tuple
#elif WINFORMS
    /// <summary>
    /// Encapsulates a tuple within the data returned from an OLAP query.
    /// </summary>
    public class Tuple : IPosition<string, object>
#else
    internal class Tuple : IPosition<string, object>
#endif
    {
        public Tuple(IList<AxisMember> members)
        {
            this.Members = new ReadOnlyCollection<AxisMember>(members);
        }

        public ReadOnlyCollection<AxisMember> Members { get; private set; }

#if MVC
        //WORKAROUND: the translator does not parse the precompilation symbols 
        //it just looks for known combinations and treats everything else as false
#else
        #region Implementation of IPosition<string, object>
        public IEnumerable<IPositionItem<string, object>> GetItems()
        {
            return this.Members;
        }

        public int ItemsCount
        {
            get { return this.Members.Count; }
        }

        public int IndexOf(IPositionItem<string, object> positionItem)
        {
            return this.Members.IndexOf((AxisMember)positionItem);
        }

        public IPositionItem<string, object> this[int itemIndex]
        {
            get { return this.Members[itemIndex]; }
        }

        public bool IsEmpty
        {
            get { return false; }
        }
        #endregion

        public Tuple Clone()
        {
            IList<AxisMember> axisMembers = new List<AxisMember>();
            foreach (AxisMember axisMember in this.Members)
            {
                axisMembers.Add(axisMember.Clone());
            }

            Tuple tuple = new Tuple(axisMembers);
            foreach (AxisMember axisMember in axisMembers)
            {
                axisMember.Position = tuple;
            }

            return tuple;
        }

        private string DebuggerDisplay
        {
            get
            {
                if (this.Members.Count == 0)
                {
                    return "Empty tuple.";
                }
                else
                {
                    System.Text.StringBuilder sb = new System.Text.StringBuilder();

                    foreach (var member in Members)
                    {
                            sb.Append(member.Caption + "; ");
                    }

                    sb.Length -= 2;

                    return sb.ToString();
                }
            }
        }
#endif
    }

#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapResultAxisMember")]
#endif
#if MVC
    internal class AxisMember
#elif WINFORMS
    /// <summary>
    /// Represents a member of an OLAP
    /// <see cref="Infragistics.Olap.Core.Data.Axis">Axis</see>.
    /// </summary>
    public class AxisMember : IHierarchicalPositionItem<string, object>
#else
    internal class AxisMember : IHierarchicalPositionItem<string, object>
#endif
    {
        public AxisMember()
        {
            this.Properties = new Dictionary<string, string>();
#if MVC
            //WORKAROUND: the translator does not parse the precompilation symbols 
            //it just looks for known combinations and treats everything else as false
#else
            this.Ordinal = -1;
#endif
        }

        public string UniqueName { get; set; }
        public string Caption { get; set; }
        public string LevelUniqueName { get; set; }
        public string HierarchyUniqueName { get; set; }
        public int LevelNumber { get; set; }

#if WINFORMS
        internal
#else
        public
#endif
        uint DisplayInfo { get; set; }

        int ChildCount
        {
            // reading of DISPLAY_INFO value explained here: 
            // http://msdn.microsoft.com/en-us/library/windows/desktop/ms725398(v=vs.85).aspx
            get { return (int)((this.DisplayInfo & ~0x00010000) & ~0x00020000); }
        }

        public bool DrilledDown
        {
            get { return (this.DisplayInfo & 0x00010000) == 0x00010000; }
        }

        public bool ParentSameAsPrev
        {
            get { return (this.DisplayInfo & 0x00020000) == 0x00020000; }
        }

        public Dictionary<string, string> Properties { get; set; }

#if MVC
        //WORKAROUND: the translator does not parse the precompilation symbols 
        //it just looks for known combinations and treats everything else as false
#else
        public IPosition<string, object> Position { get; set; }

        public string Key
        {
            get { return this.UniqueName; }
        }

        //  TFS190496
#if WINFORMS
        private object sortKey = null;
        public object SortKey
        {
            get
            {
                if ( this.sortKey == null )
                {
                }

                return
                    this.sortKey != null ?
                    this.sortKey :
                    this.Ordinal >= 0 ? this.Ordinal :
                    this.Caption as object;
            }

            set
            {
                this.sortKey = value;
            }
        }
#else

        public object SortKey
        {
            get
            {
                if (this.Ordinal > -1)
                {
                    return this.Ordinal;
                }
#if TINYCLR
                // TFS 182331 Prevent successful parsing of dates to float values
                if (this.Caption.Contains("/"))
                {
                    return this.Caption;
                }
                float decimalValue = System.Number.ParseFloat(this.Caption);
                if (!System.Number.IsNaN(decimalValue))
                {
                    return decimalValue;
                }
#else

                System.DateTime date;
                if ( System.DateTime.TryParse(this.Caption, out date) )
                    return date;

                decimal decimalValue;
                if (decimal.TryParse(this.Caption, out decimalValue))
                {
                    return decimalValue;
                }
#endif                
                return this.Caption;
            }
        }
#endif  //  #if ! WINFORMS

        public int Ordinal { get; set; }

        public string HierarchyKey
        {
            get { return this.HierarchyUniqueName; }
        }

        public string HierarchyLevelKey
        {
            get { return this.LevelUniqueName; }
        }

        public string ParentKey
        {
            get
            {
                string parentKey;
                this.Properties.TryGetValue("PARENT_UNIQUE_NAME", out parentKey);

                return parentKey;
            }
        }

        //public MemberType MemberType
        //{
        //    // MEMBER_TYPE intrinsic property described here:
        //    // http://msdn.microsoft.com/en-us/library/ms145528(v=sql.90).aspx
        //    get
        //    {
        //        string memberTypeStringValue;
        //        if (this.Properties.TryGetValue("MEMBER_TYPE", out memberTypeStringValue))
        //        {
        //            int memberTypeValue = int.Parse(memberTypeStringValue);
        //            if (memberTypeValue < 0 || memberTypeValue > 4)
        //            {
        //                memberTypeValue = 0;
        //            }

        //            return (Infragistics.Olap.Core.Data.MemberType)memberTypeValue;
        //        }

        //        return Data.MemberType.Unknown;
        //    }
        //}

        //public bool IsCalculated
        //{
        //    get
        //    {
        //        Infragistics.Olap.Core.Data.MemberType memberType = this.MemberType;
        //        return memberType == Infragistics.Olap.Core.Data.MemberType.Formula || 
        //            memberType == Infragistics.Olap.Core.Data.MemberType.Measure;
        //    }
        //}

        public int Depth
        {
            get { return this.LevelNumber; }
        }

        public bool IsExpandable { get { return this.ChildCount > 0; } }

        public AxisMember Clone()
        {
            AxisMember axisMember = new AxisMember();
            axisMember.Caption = this.Caption;
            axisMember.DisplayInfo = this.DisplayInfo;
            axisMember.HierarchyUniqueName = this.HierarchyUniqueName;
            axisMember.LevelNumber = this.LevelNumber;
            axisMember.LevelUniqueName = this.LevelUniqueName;

            axisMember.Ordinal = this.Ordinal;

            foreach (KeyValuePair<string, string> keyValuePair in this.Properties)
            {
                axisMember.Properties.Add(keyValuePair.Key, keyValuePair.Value);
            }

            axisMember.UniqueName = this.UniqueName;
            axisMember.Position = this.Position;

            //  TFS190496
#if WINFORMS
            axisMember.sortKey = this.sortKey;
#endif

            return axisMember;
        }
#endif
    }

#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
    [System.Runtime.CompilerServices.ClientName("OlapResultCell")]
#endif
#if MVC
    internal class Cell
#elif WINFORMS
    /// <summary>
    /// Encapsulates a cell within the data returned from an OLAP query.
    /// </summary>
    public class Cell
#else
    internal class Cell
#endif
    {
        public Cell()
        {
            this.Properties = new Dictionary<string, object>();
        }

        public int CellOrdinal { get; set; }
        public Dictionary<string, object> Properties { get; set; }

#if WINFORMS
        public System.Type DataType{ get; internal set; }

        static internal System.Type FromXsd(string value)
        {
            if ( string.IsNullOrEmpty(value) )
                return null;

            System.Type type = null;
            value = value.Replace("xsd:", string.Empty);
            switch ( value )
            {
                case "boolean":
                    type = typeof(bool);
                    break;

                case "byte":
                    type = typeof(byte);
                    break;

                case "date":
                case "dateTime":
                    type = typeof(System.DateTime);
                    break;

                case "decimal":
                    type = typeof(System.Decimal);
                    break;

                case "double":
                    type = typeof(System.Double);
                    break;

                case "float":
                    type = typeof(float);
                    break;

                case "int":
                case "integer":
                    type = typeof(int);
                    break;

                case "long":
                    type = typeof(long);
                    break;

                case "short":
                    type = typeof(short);
                    break;

                case "string":
                    type = typeof(string);
                    break;
                    
                default:
                    type = typeof(object);
                    break;
            }

            return type;
        }
#endif
        public Cell Clone()
        {
            Cell cell = new Cell()
            {
                CellOrdinal = this.CellOrdinal
#if WINFORMS
                ,DataType = this.DataType
#endif
            };
            foreach (KeyValuePair<string, object> keyValuePair in this.Properties)
            {
                cell.Properties.Add(keyValuePair.Key, keyValuePair.Value);
            }

            return cell;
        }
    }
}
