using System.Collections.Generic;
namespace Infragistics.Olap.Xmla
{
    /// <summary>
    /// Provides an access to extended filter information.
    /// </summary>
    public interface IMdxExtendedFilterInfo : IMdxFilterInfo
    {
        /// <summary>
        /// Gets or sets the list of additional filter elements.
        /// </summary>
        IList<IMdxElement> FilterElements { get; set; }
    }
}