namespace IgniteUiScaffolder
{
    using System;
    using System.ComponentModel.Composition;
    using System.Drawing;
    using System.Windows;
    using System.Windows.Interop;
    using System.Windows.Media;
    using System.Windows.Media.Imaging;

    using IgniteUiScaffolder.Localization;
    using IgniteUiScaffolder.Resources;

    using Microsoft.AspNet.Scaffolding;
    using Microsoft.VisualStudio.Shell;

    [Export(typeof(CodeGeneratorFactory))]
    [ProvideBindingPath]
    public class IgniteUiControllerWithViewCodeGeneratorFactory : CodeGeneratorFactory
    {
        /// <summary>
        ///  Information about the code generator goes here.
        /// </summary>
        private static readonly CodeGeneratorInformation Info = new CodeGeneratorInformation(
            displayName: ScaffoldItems.ControllerWithView,
            description: ExtensionMetadata.Description,
            author: ExtensionMetadata.Author,
            version: new Version(1, 0, 0, 0),
            id: typeof(IgniteUiCodeGenerator).Name,
            icon: ToImageSource(Icons.IgniteUI),
            gestures: new[] { "Controller", "View", "Area" },
            categories: new[] { Categories.Common, Categories.MvcView, Categories.Other });

        public IgniteUiControllerWithViewCodeGeneratorFactory()
            : base(Info)
        {
        }

        /// <summary>
        /// This method creates the code generator instance.
        /// </summary>
        /// <param name="context">The context has details on current active project, project item selected, Nuget packages that are applicable and service provider.</param>
        /// <returns>Instance of CodeGenerator.</returns>
        public override ICodeGenerator CreateInstance(CodeGenerationContext context)
        {
            return new IgniteUiCodeGenerator(context, this.Information, true);
        }

        /// <summary>
        /// Provides a way to check if the custom scaffolder is valid under this context
        /// </summary>
        /// <param name="codeGenerationContext">The code generation context</param>
        /// <returns>True if valid, False otherwise</returns>
        public override bool IsSupported(CodeGenerationContext codeGenerationContext)
        {
            if (codeGenerationContext.ActiveProject.CodeModel.Language != EnvDTE.CodeModelLanguageConstants.vsCMLanguageCSharp)
            {
                return false;
            }

            return true;
        }

        /// <summary>
        /// Helper method to convert Icon to Imagesource.
        /// </summary>
        /// <param name="icon">Icon</param>
        /// <returns>Imagesource</returns>
        public static ImageSource ToImageSource(Icon icon)
        {
            ImageSource imageSource = Imaging.CreateBitmapSourceFromHIcon(
                icon.Handle,
                Int32Rect.Empty,
                BitmapSizeOptions.FromEmptyOptions());

            return imageSource;
        }
    }
}
