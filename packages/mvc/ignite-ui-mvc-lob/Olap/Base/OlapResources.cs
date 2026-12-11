
#if WINFORMS
using Infragistics.Shared;
internal class ResourceCustomizerLocator
{
    internal static readonly Infragistics.Shared.ResourceCustomizer Customizer = new Infragistics.Shared.ResourceCustomizer();
}
#endif

#if TINYCLR
using olap.ext;
#endif

namespace Infragistics.Olap
{
#pragma warning disable 436
    /// <summary>
    /// A resource class, for looking up localized strings, etc.
    /// </summary>
    public static class OlapResources
    {
        /// <summary>
        /// String constant for not supported object type exception
        /// </summary>
        public const string NotSupportedObjectTypeStringConstant = "NotSupportedObjectType";

        /// <summary>
        /// String constant for missing required constructor exception
        /// </summary>
        public const string MissingConstructorStringConstant = "MissingConstructor";

        /// <summary>
        /// String constant for class required type exception
        /// </summary>
        public const string ClassRequiredStringConstant = "ClassRequired";

        /// <summary>
        /// String constant for trying to use wrong cube
        /// </summary>
        public const string WrongCubeStringConstant = "WrongCube";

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
