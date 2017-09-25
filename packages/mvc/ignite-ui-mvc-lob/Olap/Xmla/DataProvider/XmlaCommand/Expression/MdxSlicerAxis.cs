using System.Collections.Generic;

namespace Infragistics.Olap.Xmla
{
    public interface IMdxSlicerAxis : IMdxExtendedFilterInfo
    {        
    }

    public class MdxSlicerAxis : MdxAxis, IMdxSlicerAxis
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="MdxAxis"/> class.
        /// </summary>
        /// <param name="settings">The MDX settings used when the <see cref="IMdxElement.MdxExpression"/> of this axis is generated.</param>
        public MdxSlicerAxis(MdxSlicerAxisSettings settings) :
            base(2, settings)
        {
        }

        public IAxisFilterElement ColumnsFilter { get; set; }
        public IAxisFilterElement RowsFilter { get; set; }
        public IAxisFilterElement FiltersFilter { get; set; }
        public IAxisFilterElement MeasureFilter { get; set; }

        IList<IMdxElement> IMdxExtendedFilterInfo.FilterElements { get; set; }        
    }
}