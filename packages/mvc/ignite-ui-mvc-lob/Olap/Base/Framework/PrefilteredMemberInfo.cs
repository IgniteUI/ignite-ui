namespace Infragistics.Olap
{
    /// <summary>
    /// Provides information about initialy loaded members.
    /// </summary>
    public class PrefilteredMemberInfo
    {
        /// <summary>
        /// Gets or sets the unique name of the member.
        /// </summary>
        public string UniqueName { get; set; }

        /// <summary>
        /// Gets or sets a value indicating whether the member is selected.
        /// </summary>
        public bool IsSelected { get; set; }

        /// <summary>
        /// Gets or sets the child member for the member this <see cref="PrefilteredMemberInfo"/> represents.
        /// </summary>
        public PrefilteredMemberInfo Child { get; set; }

        /// <summary>
        /// Gets or sets the parent member for the member this <see cref="PrefilteredMemberInfo"/> represents.
        /// </summary>
        public PrefilteredMemberInfo Parent { get; set; }
    }
}