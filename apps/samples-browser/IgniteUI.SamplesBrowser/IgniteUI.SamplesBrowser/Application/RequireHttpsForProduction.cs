using IgniteUI.SamplesBrowser.Application.Model;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Text;
using System.Web.Mvc;

namespace IgniteUI.SamplesBrowser.Application
{
    public class RequireHttpsForProduction: RequireHttpsAttribute
    {
        public bool IsLocalInstall { get; set; }

        public RequireHttpsForProduction()
        {
            Config config = new Config();
            this.IsLocalInstall = config.IsLocalInstall;
        }

        public override void OnAuthorization(AuthorizationContext filterContext)
        {
            if (filterContext != null &&
                !this.IsLocalInstall &&
                !filterContext.HttpContext.Request.IsSecureConnection)
            {
                HandleNonHttpsRequest(filterContext);
            }
        }
    }
}
