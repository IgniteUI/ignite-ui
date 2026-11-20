using System.IO;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Abstractions;
using Microsoft.AspNetCore.Mvc.ModelBinding;
using Microsoft.AspNetCore.Mvc.Rendering;
using Microsoft.AspNetCore.Mvc.ViewEngines;
using Microsoft.AspNetCore.Mvc.ViewFeatures;
using Microsoft.AspNetCore.Routing;
using Microsoft.Extensions.DependencyInjection;

namespace Infragistics.Web.AspNetCore.Tests.Infrastructure
{
    /// <summary>
    /// The HTML helper of a view, as Razor gives it to the wrappers (Html.Infragistics()), with MVC's services from a
    /// <see cref="TestSite"/>.
    /// </summary>
    public static class TestHtml
    {
        public static IHtmlHelper<TModel> Helper<TModel>(TestSite site, TModel model = default)
        {
            var httpContext = new DefaultHttpContext { RequestServices = site.Services.CreateScope().ServiceProvider };
            var actionContext = new ActionContext(httpContext, new RouteData(), new ActionDescriptor());
            var viewData = new ViewDataDictionary<TModel>(site.Services.GetRequiredService<IModelMetadataProvider>(), new ModelStateDictionary())
            {
                Model = model,
            };
            var tempData = new TempDataDictionary(httpContext, site.Services.GetRequiredService<ITempDataProvider>());
            var viewContext = new ViewContext(actionContext, new NoView(), viewData, tempData, TextWriter.Null, new HtmlHelperOptions());

            IHtmlHelper<TModel> helper = httpContext.RequestServices.GetRequiredService<IHtmlHelper<TModel>>();
            ((IViewContextAware)helper).Contextualize(viewContext);
            return helper;
        }

        private sealed class NoView : IView
        {
            public string Path => "test.cshtml";

            public Task RenderAsync(ViewContext context)
            {
                return Task.CompletedTask;
            }
        }
    }
}
