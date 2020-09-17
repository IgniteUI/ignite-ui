using System;
using System.Threading.Tasks;
using Microsoft.Owin;
using Owin;
using Microsoft.Owin.Security.OpenIdConnect;
using Microsoft.Owin.Security;
using System.IdentityModel.Tokens.Jwt;
using Microsoft.Owin.Security.Cookies;
using Microsoft.IdentityModel.Protocols.OpenIdConnect;
using System.Security.Claims;
using Infragistics.ScriptCombiner.Models;
using System.Collections;
using System.Collections.Generic;
using System.Collections.ObjectModel;
using System.Globalization;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web;
using System.Web.Http;

[assembly: OwinStartup(typeof(Infragistics.ScriptCombiner.Startup))]

namespace Infragistics.ScriptCombiner
{
    public class Startup
    {
        public void Configuration(IAppBuilder app)
        {
			ServicePointManager.Expect100Continue = true;
			ServicePointManager.SecurityProtocol = SecurityProtocolType.Tls
			| SecurityProtocolType.Tls11
			| SecurityProtocolType.Tls12
			| SecurityProtocolType.Ssl3;

			JwtSecurityTokenHandler.DefaultInboundClaimTypeMap = new Dictionary<string, string>();

			app.SetDefaultSignInAsAuthenticationType(CookieAuthenticationDefaults.AuthenticationType);

			app.UseCookieAuthentication(new CookieAuthenticationOptions
			{
				AuthenticationType = CookieAuthenticationDefaults.AuthenticationType,
				SlidingExpiration = true,
				ExpireTimeSpan = new TimeSpan(0, 30, 0),
				CookieManager = new Microsoft.Owin.Host.SystemWeb.SystemWebChunkingCookieManager(),
				//CookieManager = new SystemWebCookieManager()
				// if this is "always" we get a infinite loop when authentication on HTTP (HTTPS is fine)
				CookieSecure = CookieSecureOption.SameAsRequest
			});

			app.UseOpenIdConnectAuthentication(new OpenIdConnectAuthenticationOptions
			{
				Authority = System.Configuration.ConfigurationManager.AppSettings["IdsAuthority"],
				ClientId = System.Configuration.ConfigurationManager.AppSettings["IdsAuthClientId"],
				ClientSecret = System.Configuration.ConfigurationManager.AppSettings["IdsAuthClientSecret"],
				ResponseType = System.Configuration.ConfigurationManager.AppSettings["IdsAuthResponseType"],
				Scope = System.Configuration.ConfigurationManager.AppSettings["IdsAuthScopes"],
				SignInAsAuthenticationType = CookieAuthenticationDefaults.AuthenticationType,
				RedirectUri = System.Configuration.ConfigurationManager.AppSettings["IdsAuthPostLoginRedirectUri"],
				PostLogoutRedirectUri = System.Configuration.ConfigurationManager.AppSettings["IdsAuthPostLogoutRedirectUri"],
				UseTokenLifetime = false,
				CookieManager = new Microsoft.Owin.Host.SystemWeb.SystemWebChunkingCookieManager(),
#if DEBUG
				RequireHttpsMetadata = false,
#endif
				TokenValidationParameters =
		{
			//Username mapping for IIdentity.Name
			NameClaimType = "preferred_username"
		},
				Notifications = new OpenIdConnectAuthenticationNotifications
				{
					//Sign in callback
					AuthorizationCodeReceived = n =>
					{
						// Add id_token claim to the AuthenticationTicket
						var id = n.AuthenticationTicket.Identity;
						id.AddClaim(new Claim("id_token", n.ProtocolMessage.IdToken));
						n.AuthenticationTicket = new AuthenticationTicket(id, n.AuthenticationTicket.Properties);
						return Task.CompletedTask;
					},
					//Sign in/out redirect to IDS
					RedirectToIdentityProvider = n =>
					{
						// If signing out, add the id_token_hint
						if (n.ProtocolMessage.RequestType == OpenIdConnectRequestType.Logout)
						{
							var idTokenHint = n.OwinContext.Authentication.User.FindFirst("id_token");
							if (idTokenHint != null)
								n.ProtocolMessage.IdTokenHint = idTokenHint.Value;
						}
						return Task.CompletedTask;
					},
					//Sign in failed or reexecuted
					AuthenticationFailed = n =>
					{
						//Redirect to root
						n.Response.Redirect("/");
						n.HandleResponse();
						return Task.CompletedTask;
					}
				}
			});
		}
    }
}
