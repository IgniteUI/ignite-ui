using System;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Html;

namespace Infragistics.Web.Mvc
{
    public interface IGridWrapper<T> where T : class
    {
        GridWrapper<T> AutoGenerateLayouts(bool autoGenerateLayouts);
        GridWrapper<T> ColumnLayouts(Action<GridColumnLayoutBuilder<T>> layouts);
        GridWrapper<T> Columns(Action<GridColumnBuilder<T>> builder);
        GridWrapper<T> Features(Action<GridFeatureBuilder<T>> builder);
        GridWrapper<T> LoadOnDemand(bool lod);
        HtmlString Render();
    }
}