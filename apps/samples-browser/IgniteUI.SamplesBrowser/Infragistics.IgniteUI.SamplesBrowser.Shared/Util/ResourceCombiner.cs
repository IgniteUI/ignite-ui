using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Runtime.Caching;
using System.Text;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Util
{
    public class ResourceCombiner
    {
        public IConfig Config { get; private set; }
        
        /// <summary>
        /// Creates a combined string of the contents of files on the file system.
        /// </summary>
        /// <param name="filePaths">File paths to be combined.</param>
        /// <param name="cache">The cache in which the combined result is stored.</param>
        /// <param name="cacheKey">The cache key in which to store the combined result.</param>
        /// <param name="combinedFilePath">The file path of which to write the combined string. Requires Config.EnableLocalInstallGen to be true.</param>
        /// <returns>The combined string output.</returns>
        public string GenerateCombinedResource(string[] filePaths, MemoryCache cache, string cacheKey = null, string combinedFilePath = null )
        {
            StringBuilder combinedResource = new StringBuilder();
            string output;

            foreach (var filePath in filePaths)
            {
                if (File.Exists(filePath))
                {
                    using (StreamReader sr = new StreamReader(filePath))
                    {
                        combinedResource.AppendLine(sr.ReadToEnd());
                    }
                }
            }

            output = combinedResource.ToString();

            if (!string.IsNullOrEmpty(cacheKey))
            {                
                if (cache != null)
                {
                    cache.Add(cacheKey, output, null);
                }
            }

            if(!string.IsNullOrEmpty(combinedFilePath) && this.Config.EnableLocalInstallGen)
            {
                using (FileStream fs = File.Create(combinedFilePath))
                {
                    byte[] outputBytes = Encoding.UTF8.GetBytes(output);
                    fs.Write(outputBytes, 0, outputBytes.Length);
                }
            }

            return output;
        }

        /// <summary>
        /// Retrieves the combined string from cache.
        /// </summary>
        /// <param name="cacheKey">The key of the cached combined string.</param>
        /// <param name="cache">The cache containing the combined string.</param>
        /// <returns>Combined string from cache.</returns>
        public string GetCachedOuput(string cacheKey, MemoryCache cache)
        {
            string output = null;

            if (cache != null)
            {
                output = cache.Get(cacheKey) as string;
            }

            return output;
        }

        /// <summary>
        /// Initializes a new instance of the ResourceCombiner class
        /// </summary>
        /// <param name="config">The IConfig with parameters of the appliation.</param>
        public ResourceCombiner(IConfig config)
        {
            this.Config = config;
        }
    }
}
