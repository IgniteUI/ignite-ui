namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an information about the type of the <see cref="IMdxElement"/>.
    /// </summary>
    public enum MdxElementType
    {
        /// <summary>
        /// Represents a single element.
        /// </summary>
        Member,

        /// <summary>
        /// Represents an hierarchy element.
        /// </summary>
        MemberTree,

        /// <summary>
        /// Represents a custom (calculated) element.
        /// </summary>
        Calculated,

        /// <summary>
        /// Represents a filter element.
        /// </summary>
        Filter,

        /// <summary>
        /// Represents a collection of elements.
        /// </summary>
        Collection,

        /// <summary>
        /// Represents an user defined element for new element types which implements <see cref="IMdxElement"/>.
        /// </summary>
        UserDefined
    }
}