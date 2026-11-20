using System;
using Microsoft.AspNetCore.Http;
using Microsoft.Extensions.Caching.Memory;
using Microsoft.Extensions.DependencyInjection;

namespace IgniteUI.SamplesBrowser.Application
{
    /// <summary>
    /// Bridges for code written against System.Web: HttpContext.Current and an object-valued session.
    ///
    /// The sample repositories (Models/Repositories) are static and kept per-visitor data in the session as
    /// object graphs. ASP.NET Core has no HttpContext.Current, and its session stores bytes only, so this class
    /// gives them the current request through IHttpContextAccessor and keeps the objects in the memory cache,
    /// keyed by the visitor's session id, with the session's idle timeout.
    /// </summary>
    public static class SamplesBrowserContext
    {
        /// <summary>The idle timeout of a visitor's data, as the session's (20 minutes, the System.Web default).</summary>
        public static readonly TimeSpan SessionIdleTimeout = TimeSpan.FromMinutes(20);

        /// <summary>Set at startup.</summary>
        public static IHttpContextAccessor HttpContextAccessor { get; set; }

        /// <summary>The current request, like System.Web's HttpContext.Current.</summary>
        public static HttpContext Current
        {
            get { return HttpContextAccessor?.HttpContext; }
        }

        /// <summary>A service of the current request.</summary>
        public static T GetService<T>()
        {
            HttpContext context = Current ?? throw new InvalidOperationException("There is no current request.");
            return context.RequestServices.GetRequiredService<T>();
        }

        /// <summary>Session["key"] for reading.</summary>
        public static object GetSessionObject(string key)
        {
            HttpContext context = Current;
            if (context == null)
                return null;
            return GetCache(context).Get(CacheKey(context, key));
        }

        /// <summary>Session["key"] = value.</summary>
        public static void SetSessionObject(string key, object value)
        {
            HttpContext context = Current ?? throw new InvalidOperationException("There is no current request.");
            // ASP.NET Core only sends the session cookie once something is stored in the session.
            if (context.Session.GetString(SessionMarker) == null)
                context.Session.SetString(SessionMarker, "1");
            GetCache(context).Set(CacheKey(context, key), value, new MemoryCacheEntryOptions { SlidingExpiration = SessionIdleTimeout });
        }

        /// <summary>The visitor's session id (Session.SessionID).</summary>
        public static string SessionId
        {
            get { return Current?.Session.Id; }
        }

        private const string SessionMarker = "sb";

        private static string CacheKey(HttpContext context, string key)
        {
            return "session:" + context.Session.Id + ":" + key;
        }

        private static IMemoryCache GetCache(HttpContext context)
        {
            return context.RequestServices.GetRequiredService<IMemoryCache>();
        }
    }
}
