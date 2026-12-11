//using System;
//using System.Collections.Generic;
//using System.Linq;
//using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
//using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;

//namespace Infragistics.IgniteUI.SamplesBrowser.Shared.Metadata
//{
//    public static class MetadataFactory
//    {
//        private static XmlRepositoryBase CreateMetadataFactory(XmlRepositoryBase metadata)
//        {
//            metadata.Initialize();
//            return metadata;
//        }

//        public static Control ComponentMetadata(string controlPath, string culture, IFileSystem fileHelper)
//        {
//            //var metadata = new Control(componentPath, culture, fileHelper);
//            //return CreateMetadataFactory(metadata) as Control;

//            var repository = new ControlRepository(culture, fileHelper);
//            //repository.Initialize();

//            Control control = repository.GetControl(controlPath);

//            return control;
//        }

//        public static TableOfContentsRepository IndexMetadata(string culture, IFileSystem fileHelper)
//        {
//            var metadata = new TableOfContentsRepository(culture, fileHelper);
//            return CreateMetadataFactory(metadata) as TableOfContentsRepository;
//        }

//        public static ApplicationSampleRepository AppSamplesMetadata(string culture, IFileSystem fileHelper)
//        {
//            var metadata = new ApplicationSampleRepository(culture, fileHelper);
//            return CreateMetadataFactory(metadata) as ApplicationSampleRepository;
//        }

//        public static Sample SampleMetadata(string samplePath, Control control, IFileSystem fileHelper)
//        {
//            if (control == null || fileHelper == null)
//                throw new ArgumentNullException();

//            var repository = new SampleRepository(control.Culture, fileHelper);
//            //repository.Initialize();

//            //if (!repository.IsValid)
//            //    return null;

//            var sample = repository.GetSample(samplePath, control);

//            return sample;
//        }

//        public static LocalizationMetadata LocalizationMetadata(string culture, string filePath)
//        {
//            var metadata = new LocalizationMetadata(culture, filePath);
//            return CreateMetadataFactory(metadata) as LocalizationMetadata;
//        }


//    }
//}