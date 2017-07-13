
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Entities
{
    /// <summary>
    /// Represents a link to API documentation.
    /// </summary>
    public class ApiLink : ILink
    {
        private string _partialUrl;
        public string LinkText { get; private set; }
        public string Url { get; private set; }
        public bool IsUrlGenerated { get { return !string.IsNullOrEmpty(this.Url); } }
        
        /// <summary>
        /// Determines if URL is a complete URL beginning with http or https.
        /// </summary>
        /// <param name="url">The URL to check</param>
        /// <returns>Whether or not the URL is a complete URL (contains http or https)</returns>
        private bool IsFullUrl(string url)
        {
            var text = url != null ? url : "";
            if (text.Trim().StartsWith("http://") || text.Trim().StartsWith("https://"))
                return true;

            return false;
        }

        /// <summary>
        /// Attempts to generate a URL from the value provided during instantiation. Throws an exception if unnsuccessful.
        /// </summary>
        /// <param name="config"></param>
        public void GenerateUrl(IConfig config)
        {
            if (!string.IsNullOrEmpty(this._partialUrl))
                Url = string.Format(config.MainApiUrlFormat, this._partialUrl);
            else if (string.IsNullOrEmpty(this.Url))
                throw new Exception("Unable to generate API Url");
        }        

        /// <summary>
        /// Creates an ApiLink object.
        /// </summary>
        /// <param name="apiUrl">The URL opf the API. Can be the full URL or the portion of the URL from the API docs excluding the host.</param>
        /// <param name="linkText">The display text of the URL object or member.</param>
        public ApiLink(string apiUrl, string linkText)
        {                        
            if (this.IsFullUrl(apiUrl))
            {
                this.Url = apiUrl;
            }
            else
            {
                this._partialUrl = apiUrl;
            }

            this.LinkText = linkText;
        }
    }
}
