using System.Reflection;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using Infragistics.Web.Mvc;
using System.Web.UI;
using System.Security;

// General Information about an assembly is controlled through the following 
// set of attributes. Change these attribute values to modify the information
// associated with an assembly.
#if MVC4
[assembly: AssemblyTitle("Infragistics.Web.Mvc4")]
#elif MVC5
[assembly: AssemblyTitle("Infragistics.Web.Mvc5")]
#else
[assembly: AssemblyTitle("Infragistics.Web.Mvc")]
#endif

#if FREE
[assembly: AssemblyDescription("Infragistics.Web.Mvc Free")]
#else
[assembly: AssemblyDescription("Infragistics.Web.Mvc")]
//[assembly: SecurityRules(SecurityRuleSet.Level2)]
#endif
[assembly: AssemblyConfiguration("")]
[assembly: AssemblyCompany("Infragistics, Inc.")]
[assembly: AssemblyProduct("Infragistics IGniteUI")]
[assembly: AssemblyCopyright("Copyright © Infragistics, Inc. " + AssemblyVersion.EndCopyrightYear)]
[assembly: AssemblyTrademark("")]
[assembly: AssemblyCulture("")]

#if !MVC5
[assembly: AllowPartiallyTrustedCallers()]
#endif

// Setting ComVisible to false makes the types in this assembly not visible 
// to COM components.  If you need to access a type in this assembly from 
// COM, set the ComVisible attribute to true on that type.
[assembly: ComVisible(false)]

// The following GUID is for the ID of the typelib if this project is exposed to COM
[assembly: Guid("16704a67-d033-4063-b282-6528f5c3e11a")]

// Version information for an assembly consists of the following four values:
//
//      Major Version
//      Minor Version 
//      Build Number
//      Revision
//
// You can specify all the values or you can default the Revision and Build Numbers 
// by using the '*' as shown below:
[assembly: System.Resources.SatelliteContractVersion(AssemblyVersion.SatelliteContractVersion)]
[assembly: AssemblyVersion(AssemblyVersion.Version)]
[assembly: AssemblyFileVersion(AssemblyVersion.Version)]
[assembly: AssemblyInformationalVersion(AssemblyVersion.InformationalVersion)]
[assembly: InternalsVisibleTo("Infragistics.Olap.DataProvider.Adomd.Mvc, PublicKey=" + AssemblyVersion.PublicKey)]

#if TRIAL
[assembly: WebResource("Resources.TrialWatermark.js", "test/javascript")]
#endif