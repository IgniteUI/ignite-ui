#region using
using System.Resources;
using System.Globalization;
using System.ComponentModel;

#endregion

namespace Infragistics.Web.Mvc
{
    #region SR
    internal sealed class SR
    {
        #region Member Variables

        private static SR loader = null;
        private ResourceManager[] resources = null;

        #endregion Member Variables

        #region Contructor
        private SR()
        {
            string baseName = FrameworkAssemblyRef.BaseResourceName.Replace("Infragistics.Web.Mvc", "Infragistics.Web.AspNetCore");
#if !CLR4
            System.Diagnostics.Debug.Assert(baseName != null, string.Format("Invalid 'AssemblyRef.BaseResource' constant defined for the assembly '{0}'", System.Reflection.IntrospectionExtensions.GetTypeInfo(typeof(SR)).Assembly.FullName));
#endif

            string[] resourceNames = baseName.Split(';');

            int resourceCount = 0;

            // count them up since someone could have empty items in the list
            // or have the string end with a semi-colon
            foreach (string resource in resourceNames)
            {
                if (resource != null && resource.Length > 0)
                    resourceCount++;
            }

#if !CLR4
            System.Diagnostics.Debug.Assert(resourceCount > 0, "No valid resource string names listed in the 'AssemblyRef.BaseResource'");
#endif

            // create the array
            this.resources = new ResourceManager[resourceCount];

            System.Reflection.Assembly assembly = System.Reflection.IntrospectionExtensions.GetTypeInfo(GetType()).Assembly;
            int index = 0;

            // count them up since someone could have empty items in the list
            foreach (string resource in resourceNames)
            {
                if (resource != null && resource.Length > 0)
                    this.resources[index++] = new ResourceManager(resource, assembly);
            }
        }
        #endregion Contructor

        #region Methods

        #region GetLoader
        private static SR GetLoader()
        {
            if (SR.loader == null)
            {
                System.Type Type = typeof(SR);

                System.Threading.Monitor.Enter(Type);

                try
                {
                    if (SR.loader == null)
                    {
                        SR.loader = new SR();
                    }
                }
                finally
                {
                    System.Threading.Monitor.Exit(Type);
                }
            }
            return SR.loader;
        }
        #endregion GetLoader

        #region GetString methods

        /// <summary>
        /// Returns the resource string using the specified name and default culture.
        /// </summary>
        /// <param name="name">Name of the string resource to return.</param>
        /// <returns>Null if the name is null; otherwise a string from the resource for the default culture.</returns>
        public static string GetString(string name)
        {
            return SR.GetString(null, name);
        }

        /// <summary>
        /// Returns the resource string using the specified resource name and default culture. The string is then formatted using the arguments specified.
        /// </summary>
        /// <param name="name">Name of the string resource to return.</param>
        /// <param name="args">Arguments supplied to the string.Format method when formatting the string.</param>
        /// <returns>Null if the name is null; otherwise a formatted string using the resource specified.</returns>
        public static string GetString(string name, params object[] args)
        {
            return SR.GetString(null, name, args);
        }

        /// <summary>
        /// Returns the resource string using the culture and name specified.
        /// </summary>
        /// <param name="culture">Culture whose resource should loaded. The resource will go through a fallback process to locate the appropriate resources.</param>
        /// <param name="name">Name of the string resource to return.</param>
        /// <returns>Null if the name is null; otherwise a localized string for specified culture.</returns>
        public static string GetString(CultureInfo culture, string name)
        {
            return SR.GetString(culture, name, null);
        }

        /// <summary>
        /// Returns the resource string using the name and culture specified. The string is then formatted using the arguments specified.
        /// </summary>
        /// <param name="culture">Culture whose resource should loaded. The resource will go through a fallback process to locate the appropriate resources.</param>
        /// <param name="name">Name of the string resource to return.</param>
        /// <param name="args">Arguments supplied to the string.Format method when formatting the string.</param>
        /// <returns>Null if the name is null; otherwise a formatted string using the resource specified.</returns>
        public static string GetString(CultureInfo culture, string name, params object[] args)
        {
            SR sr = SR.GetLoader();
            // Never return null. Instead return an empty string
            if (sr == null)
                return string.Empty;

            string str = sr.GetString(name, culture);
            if (str == null)
                str = string.Empty;

            // Only call string.Format if the base string is at least
            // 3 characters long which is the minimum to contain a 
            // substition string (e.g. '{0}')
            if (args != null && args.Length > 0 && str.Length > 2)
            {
                // Wrap the string.Format in a try/catch so that we will
                // return the original unformatted resource string in the case 
                // where there were more arguments than substition literals in the string
                try
                {
                    str = string.Format(null, str, args);
                }
                catch
                {
                }
            }

            return str;
        }

        // Added a helper method to check the array of resource managers
        private string GetString(string name, CultureInfo culture)
        {
            foreach (ResourceManager rm in this.resources)
            {
                string value = rm.GetString(name, culture);

                if (value != null)
                    return value;
            }

            return null;
        }
        #endregion GetString methods

        #endregion Methods
    }

    #endregion

    #region LocalizedCategory
    [System.AttributeUsage(System.AttributeTargets.All, AllowMultiple = false, Inherited = true)]
    internal sealed class LocalizedCategoryAttribute : System.Attribute
    {
        #region Constructor
#if DEBUG
        /// <summary>
        /// Initializes a new <b>LocalizedCategoryAttribute</b>.
        /// </summary>
        /// <param name="category">Name of the resource containing the localizable category name.</param>
#endif
        public LocalizedCategoryAttribute(string category)         
        {
        }
        #endregion //Constructor

        #region Properties
        /// <summary>
        /// Returns the localized category name.
        /// </summary>
        /// <param name="value">Name of the category to retreive.</param>
        /// <returns>The localized string value.</returns>
        private string GetLocalizedString(string value)
        {
            return SR.GetString(value);
        }
        #endregion //Properties
    }
    #endregion

    #region LocalizedDescription

    [System.AttributeUsage(System.AttributeTargets.All, AllowMultiple = false, Inherited = true)]
    internal sealed class LocalizedDescriptionAttribute : System.Attribute
    {
        #region Member Variables

        private bool loaded = false;

        #endregion Member Variables

        #region Constructor
#if DEBUG
        /// <summary>
        /// Creates a new instance of a <b>LocalizedDescriptionAttribute</b>.
        /// </summary>
        /// <param name="description">Name of the resource containing the localizable description.</param>
#endif
        public LocalizedDescriptionAttribute(string description)          
        {
            
        }
        #endregion //Constructor

        #region Properties

#if DEBUG
        /// <summary>
        /// Returns the description using the resource manager.
        /// </summary>
#endif
        public string Description
        {
            get
            {
                if (!loaded)
                {
                    loaded = true;
                    this.DescriptionValue = SR.GetString(this.Description);
                }

                return this.Description;
            }
        }

        public string DescriptionValue { get; private set; }

        #endregion Properties
    }
    #endregion

}
