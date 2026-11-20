namespace Infragistics.Web.Mvc
{
    /// <summary>
    /// Specifies the version of the assembly being attributed.
    /// </summary>
	public class AssemblyVersion
	{
        /// <summary>
        /// Specify copyright year
        /// </summary>
		public const string EndCopyrightYear = "2025";
#if CLR5
		/// <summary>
		/// The CLR version
		/// </summary>
		public const string CLR = "5";
#elif CLR4
		/// <summary>
		/// The CLR version
		/// </summary>
		public const string CLR = "4";
#elif CLR3
        /// <summary>
        /// The CLR version
        /// </summary>
		public const string CLR = "3";
#else
        /// <summary>
        /// Set CLR version
        /// </summary>
		public const string CLR = "2";
#endif
        /// <summary>
        /// Set major and minor version of the assembly.
        /// </summary>
		public const string MajorMinor = "25.1";
		//public const string Build = "20111";
        /// <summary>
        /// Set revision number
        /// </summary>
		public const string Revision = "1";
        /// <summary>
        /// Set contract version..
        /// </summary>
		public const string SatelliteContractVersion = MajorMinor + ".0.0";

        /// <summary>
        /// Set assembly version.
        /// </summary>
		public const string Version = CLR + "." + MajorMinor + "." + Revision;

		// The product version, with a pre-release's label; a release build stamps it (packages/mvc/build/version.mjs).
		internal const string InformationalVersion = Version;

        internal const string PublicKey = "002400000480000094000000060200000024000052534131000400000100010001afa6285b0af5cdd03aa2b6fdaf33fc4759cf9cd9bcf8b778ae60b9fcf71fc8126b78dbf930519614013b7999297907dd9c00bcc487a14f4c6733fe9adb96c053f005d7148f1666fcb882a0f9ba4307c85694b3322889dab357ad5cefd72ccc45e1b6973bdd2f15b2a300077b8d9de30739200887c5407c8a68c90345cbc4f1";

	}
}