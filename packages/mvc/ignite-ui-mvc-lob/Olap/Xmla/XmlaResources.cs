#if WINFORMS
using Infragistics.Shared;
internal class ResourceCustomizerLocator
{
    internal static readonly Infragistics.Shared.ResourceCustomizer Customizer = new Infragistics.Shared.ResourceCustomizer();
}
#endif
namespace Infragistics.Olap.Xmla
{
#pragma warning disable 436
    /// <summary>
    /// A resource class, for looking up localized strings, etc.
    /// </summary>
    public static class XmlaResources
    {
        /// <summary>
        /// String constant for unable to set the coookie container exception
        /// </summary>
        public const string UnableToSetCookieContainerStringConstant = "UnableToSetCookieContainer";

        /// <summary>
        /// String constant for null element exception
        /// </summary>
        public const string NullElementExceptionStringConstant = "NullElementException";

        /// <summary>
        /// String constant for null element exception when we have a tag
        /// </summary>
        public const string NullElementExceptionWithTagStringConstant = "NullElementExceptionWithTag";
        
        /// <summary>
        /// Returns the resource string.
        /// </summary>
        /// <param name="resourceName">Name of the resource.</param>
        /// <returns>Localized resource</returns>
        public static string GetString(string resourceName)
        {
            return SR.GetString(resourceName);
        }
    }
#pragma warning restore 436
}
