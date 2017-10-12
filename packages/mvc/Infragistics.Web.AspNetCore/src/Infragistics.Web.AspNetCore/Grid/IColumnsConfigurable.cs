using System.Collections.Generic;

namespace Infragistics.Web.Mvc.Grid
{
    interface IColumnsConfigurableFeature
    {
        List<ColumnFixingSetting> ColumnSettings { get; set; }
    }
}
