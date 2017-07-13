namespace IgniteUiScaffolder.Models
{
    using System;
    using System.Globalization;
    using EnvDTE;

    /// <summary>
    /// Wrapper for CodeType so we can use it in the UI.
    /// </summary>
    public class ModelType
    {
        public ModelType(CodeType codeType)
        {
            if (codeType == null)
            {
                throw new ArgumentNullException("codeType");
            }

            this.CodeType = codeType;
            this.TypeName = codeType.FullName;
            this.ShortTypeName = codeType.Name;
            this.DisplayName = (codeType.Namespace == null || 
                                string.IsNullOrWhiteSpace(codeType.Namespace.FullName)) ?
                                codeType.Name :
                                string.Format(CultureInfo.InvariantCulture, "{0} ({1})", 
                                codeType.Name, codeType.Namespace.FullName);
        }

        public CodeType CodeType { get; set; }

        public string DisplayName { get; set; }

        public string TypeName { get; set; }

        public string ShortTypeName { get; set; }
    }
}
