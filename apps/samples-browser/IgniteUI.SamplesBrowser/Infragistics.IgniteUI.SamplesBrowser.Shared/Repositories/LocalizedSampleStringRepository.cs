using System.Collections.Generic;

namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories
{
    public class LocalizedSampleStringRepository : XmlRepositoryBase
    {
        public Dictionary<string, string> GetLocalizedSampleStrings(string filePath)
        {
            Initialize(filePath);
            if (!this.IsValid)
                return null;

            return ParseLocalizedSampleStrings();
        }

        public LocalizedSampleStringRepository(string culture)
            : base(culture) { }

        //public override void ProcessXml()
        //{
        //    LocalizedSampleStrings = ParseLocalizedSampleStrings();
        //}        
    }
}