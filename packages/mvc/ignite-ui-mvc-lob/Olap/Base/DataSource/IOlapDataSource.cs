using System;
using System.Collections;
using Infragistics.Olap.Core.Data;
using System.Collections.Generic;

#if TINYCLR
using System.ThreadingTasks;
#else
using System.Threading.Tasks;
#endif

namespace Infragistics.Olap.Core
{
#if TINYCLR
    [System.Runtime.CompilerServices.DontObfuscate]
#endif
    internal interface IOlapDataSource
    {
        bool IsInitialized { get; }

        Task<MetadataTreeItem> Initialize();

        MetadataTreeItem MetadataTree { get; }

        IList<ICoreOlapElement> RowAxis { get; }

        IList<ICoreOlapElement> ColumnAxis { get; }

        IList<Hierarchy> Filters { get; }

        IList<Measure> Measures { get; }

        int MeasureListIndex { get; set; }
        MeasureListLocation MeasureListLocation { get; set; }

        void ExpandTupleMember(string axisName, int tupleIndex, int memberIndex);
        void CollapseTupleMember(string axisName, int tupleIndex, int memberIndex);

        Result Result { get; }

        void ClearPendingChanges();
        Task<Result> Update();

        ArrayListCollection<Cube> Cubes { get; }
        Cube Cube { get; }
        Task<MetadataTreeItem> SetCube(string cubeName);

        ICoreOlapElement GetCoreElement(Func<ICoreOlapElement, bool> predicate, Type elementType);
        IEnumerable<ICoreOlapElement> GetCoreElements(Func<ICoreOlapElement, bool> predicate, Type elementType);

        Task<IEnumerable<Member>> GetMembersOfLevel(string levelUniqueName);
        Task<IEnumerable<Member>> GetMembersOfHierarchy(string hierarchyUniqueName);
        Task<IEnumerable<Member>> GetMembersOfMember(string memberUniqueName);

        bool TryGetMember(string memberUniqueName, out Member member);
        bool TryGetMembersForLevel(string levelUniqueName, out IList<Member> members);

        IEnumerable<string> GetFilterMemberNames(string hierarchyUniqueName);
        void AddFilterMember(string hierarchyUniqueName, string memberUniqueName);
        void RemoveFilterMember(string hierarchyUniqueName, string memberUniqueName);
        void RemoveAllFilterMembers(string hierarchyUniqueName);
    }
}
