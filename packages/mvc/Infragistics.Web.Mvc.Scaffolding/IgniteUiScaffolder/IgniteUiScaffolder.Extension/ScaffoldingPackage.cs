namespace IgniteUiScaffolder.Extension
{
    using Microsoft.VisualStudio.Shell;
    using System.Runtime.InteropServices;

    [PackageRegistration(UseManagedResourcesOnly = true)]
    [ProvideBindingPath]
    [Guid("40e7bb7e-f72d-44cf-8439-2567be2590c6")]
    public sealed class ScaffoldingPackage : Package
    {
        public ScaffoldingPackage()
        { }

        protected override void Initialize()
        {
            base.Initialize();
        }
    }
}