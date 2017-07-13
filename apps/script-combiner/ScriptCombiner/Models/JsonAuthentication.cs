using System;
using System.Collections.Generic;
using System.Collections.Specialized;
using System.Linq;
using System.Net;
using System.Web;

namespace Infragistics.ScriptCombiner.Models
{
    /// <summary>
    /// Utility class to handle calls to the Infragistics.com Json authentication service.
    /// </summary>
    public static class JsonAuthentication
    {
        /// <summary>
        /// Attempt authentication with the given username and password.
        /// </summary>
        /// <param name="username">Username to try.</param>
        /// <param name="password">Password to try.</param>
        /// <returns><see cref="JsonAuthenticationRepsonse"/> that indicates success, failure, or exception state.
        /// <para>Uses authentication_service_url app setting for URL to use for auth. Assumes it is an ASP.NET Json auth service, e.g., /Authentication_JSON_AppService.axd/Login.</para></returns>
        public static JsonAuthenticationResponse AuthenticateUser(string username, string password)
        {
            var response = new JsonAuthenticationResponse();
            response.Status = JsonAuthenticationStatus.NoMatch; // just to be on the safe side :)
            try
            {
                string reqData = "{" + String.Format(" userName: '{0}', password: '{1}', createPersistentCookie: false ", username, password) + "}";
                var client = new WebClient();
                client.Headers.Add("Content-Type", "application/json");
                var resData = client.UploadString(System.Configuration.ConfigurationManager.AppSettings["authentication_service_url"], "POST", reqData);
                response.Status = resData == "{\"d\":false}" ? JsonAuthenticationStatus.NoMatch : JsonAuthenticationStatus.Success;                
            }
            catch (Exception ex)
            {
                response.Status = JsonAuthenticationStatus.Exception;
                response.FailureException = ex;
            }
            return response;
        }
    }

    /// <summary>
    /// Provides information about the authentication attempt success/failure.
    /// </summary>
    public sealed class JsonAuthenticationResponse 
    {
        /// <summary>
        /// Gets or sets the status of the attempt.
        /// </summary>
        public JsonAuthenticationStatus Status { get; set; }
        /// <summary>
        /// Gets or sets the exception that caused the failure of the attempt.
        /// </summary>
        /// <remarks>To be used in conjunction with <see cref="JsonAuthenticationStatus.Exception"/>.</remarks>
        public Exception FailureException { get; set; }
    }

    /// <summary>
    /// Status of authentication attempt.
    /// </summary>
    public enum JsonAuthenticationStatus
    {
        /// <summary>
        /// Means password and username matched and no exception occurred in the attempt.
        /// </summary>
        Success,
        /// <summary>
        /// Means passowrd and username did not match and no exception occurred in the attempt.
        /// </summary>
        NoMatch,
        /// <summary>
        /// Means could not ascertain if password and username matched because an exception occurred.
        /// </summary>
        Exception
    }
}