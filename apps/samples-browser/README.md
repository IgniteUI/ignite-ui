# Ignite UI Samples Browser
This readme provides detailed information regarding the way to setup the Samples Browser, the required dependencies and prerequisites and how to update or add samples to the Samples Browser.

## System Requirements
Before running the Samples Browser please make sure you have the following installed:
1. Microsoft Visual Studio  
2. Microsoft ASP.NET MVC 4
3. Infragistics Ignite UI
4. SQL Server® Express or LocalDB (see 'More on SQL Server Connections' section)


## How to build and run the Samples Browser
1. Update the repository to the latest version: right click on the master branch in Visual Studio and click "Pull", or use the terminal
    ```
    git pull 
    ``` 
2. Navigate to IgniteUI.SamplesBrowser folder and open Infragistics.IgniteUI.SamplesBrowser.sln in Visual Studio
3. Restore the NuGet packages - in the "Solution Explorer" panel, right click on the solution and select "Restore NuGet Packages" menu item
4. Go to your local Ignite UI install folder - usually it is C:\Program Files (x86)\Infragistics. If you have several versions installed - open the one you need, then open IgniteUI folder. For example if you have installed version 18.1, your default path would be  C:\Program Files (x86)\Infragistics\2018.1\Ignite UI. Copy the css and js folders, then paste them in the samples browser folder: ignite-ui-samples-browser\IgniteUI.SamplesBrowser\IgniteUI.SamplesBrowser\igniteui - here the application expects to find the product files. Please note that the AngularJS samples require the igniteui-angularjs.js file that has to be downloaded either by using NPM: 
    ```
    npm install igniteui-angularjs
    ```
    or manually by following this link - https://github.com/IgniteUI/igniteui-angularjs/blob/master/src/igniteui-angularjs.js
5. Right-click the Infragistics.IgniteUI.SamplesBrowser project and click "Build"
6. Run the solution (<kbd>CTRL</kbd> + <kbd>F5</kbd>)
7. By default the application would try to open http://localhost:35932/ . Use https://localhost:44372/ instead. 
In some browsers (like Google Chrome or Mozilla Firefox) you might get a warning that your connection is not secure: if this happens add an exception for this site - that way the browser would know about it and would allow you to open it. 
8. Browse the samples 

## How to add a new sample to Samples Browser
1. Open the Visual Studio Solution Explorer and expand Infragistics.IgniteUI.SamplesBrowser, then expand HtmlSamples folder. This is the folder containing all the samples. They are sorted by component names - for example all samples regarding the igGrid are into the "grid" folder.
2. Expand the folder containing the samples for the appropriate component or create a new folder. 
3. Add the new sample html file. For example "data-binding.html".
4. All the references to the scripts and the CSS files use relative paths and point to the igniteui subfolder of the Infragistics.IgniteUI.SamplesBrowser project (the same one that you copy/pasted the product files into). Please note that you may have to right-click on the newly added html file and select "Include in project"
5. Navigate to Infragistics.IgniteUI.SamplesBrowser -> App_Data -> metadata. This is the subfolder containing the xml files with the details for each sample. In this case add "data-binding.xml". Copy the following contents in it:
```
<?xml version="1.0" encoding="utf-8" ?>
<Component>
  <LocalizedContent Language="en">
    <Name></Name>
    <SampleStrings>
      <LocalizedSampleString Key="" Value=""/>
    </SampleStrings>
    <Description></Description>
    <PageKeywords></PageKeywords>
    <SampleGroups>
      <SampleGroup ID="1"></SampleGroup>
    </SampleGroups>
  </LocalizedContent>
  <LocalizedContent Language="ja">
    <Name></Name>
    <SampleStrings>
      <LocalizedSampleString Key="" Value=""/>
    </SampleStrings>
    <Description></Description>
    <PageKeywords></PageKeywords>
    <SampleGroups>
      <SampleGroup ID="1"></SampleGroup>
    </SampleGroups>
  </LocalizedContent>
  <ClientApiUrl></ClientApiUrl>
  <HelpPageName></HelpPageName>
  <ForumNumber></ForumNumber>
  <IconImage></IconImage>
  <ServerRuntime>File</ServerRuntime>
  <IsFeatureComponent>True</IsFeatureComponent>
  <Status>New</Status>
  <TOC>
    <SampleGroup ID="1">
      <Sample></Sample>
    </SampleGroup>
  </TOC>
</Component>
```
Every component metadata folder also contains a component.xml file with the TOC for this section of the navigation pane, where the newly added xml file has to be included, like this:
```
<Component>
<!-- Content omitted -->
  <TOC>
    <SampleGroup ID="1">
      <Sample>data-binding</Sample>
    </SampleGroup>
  </TOC>
</Component>
```

* Sample runtime
In the Xml sample file there is <ServerRuntime> tag. This tag is important as it tells the Samples Browser how to run the sample.
The options for <ServerRuntime> are "File" or "ASPNETMVC". The former means that the sample is plain html sample, so the Samples Browser looks for an html file in the HtmlSamples directory.
The later means that the sample is an ASP.NET MVC sample and the Samples Browser looks for a View and a Controller action to run the sample.

## How to add a new TypeScript sample
The steps above apply when adding a TypeScript sample as well, but there are a few additional ones that are required. Every TypeScript sample should add its TypeScript files (*.ts) in the Infragistics.IgniteUI.SamplesBrowser/TypeScriptSamples directory. The ".ts" files are transpiled on build. In your Html sample you should reference the transpiled ".js" file from the "Infragistics.IgniteUI.SamplesBrowser/TypeScriptSamples" directory.
For example: if the igPivotGrid didn't have a TypeScript sample and it has to be added, the following steps should be followed: 
1. Add a new Html sample file into the Infragistics.IgniteUI.SamplesBrowser/HtmlSamples/pivot-grid folder. Let's name it typescript.html. This file would contain the references to all the CSS files and scripts that are required by Ignite UI in order for the pivot grid to initialize correctly, just like every other html sample in the folder.
2. Add a TypeScript file into the Infragistics.IgniteUI.SamplesBrowser/TypeScriptSamples/pivot-grid folder. Let's name it "typescript.ts". In the file add references to the jqueryui.d.ts, jquery.d.ts and igniteui.d.ts files located in the Infragistics.IgniteUI.SamplesBrowser/js/typings folder: 
    ```
    /// <reference path="../../js/typings/jquery.d.ts" />
    /// <reference path="../../js/typings/jqueryui.d.ts" />
    /// <reference path="../../js/typings/igniteui.d.ts" />
    ```

3. Put a reference to the TypeScript file in the html sample file. Open typescript.html in the pivot grid folder and include this in the html body: 
    ```
    <script src="../../TypeScriptSamples/pivot-grid/typescript.js"></script>
    ```
This would render the pivot grid.

## Tips on adding localization to the samples

* The component.xml file in the metadata\component-name folder contains the localized strings of all the samples of the component under "<SampleString>" tag. To add new string add `<LocalizedSampleString>` tag like this:
```
<?xml version="1.0" encoding="utf-8" ?>
<Component>
  <LocalizedContent Language="en">
    <Name>Data Grid</Name>
    <SampleStrings>
      <LocalizedSampleString Key="lbl_Name" Value="First Name"/>
    </SampleStrings>
    <Description>Use the fastest jQuery grid on the market to get more interactivity out of your static HTML tables and data.</Description>
    <PageKeywords>igGrid</PageKeywords>
    <SampleGroups>
      <SampleGroup ID="1">Data Binding</SampleGroup>
    </SampleGroups>
  </LocalizedContent>
  <LocalizedContent Language="ja">
    <Name>Data Grid</Name>
    <SampleStrings>
      <LocalizedSampleString Key="lbl_Name" Value="名前"/>
    </SampleStrings>
    <Description></Description>
    <PageKeywords>igGrid</PageKeywords>
    <SampleGroups>
      <SampleGroup ID="1">データ バインディング</SampleGroup>
    </SampleGroups>
  </LocalizedContent>
  <ClientApiUrl>ui.igGrid</ClientApiUrl>
  <HelpPageName>iggrid</HelpPageName>
  <ForumNumber>499</ForumNumber>
  <IconImage>jquery-grid-logo.png</IconImage>
  <ClientRuntime>jQueryUI</ClientRuntime>
  <IsFeatureComponent>True</IsFeatureComponent>
  <Status>Updated</Status>
  <TOC>
    <SampleGroup ID="1">
      <Sample>json-binding</Sample>
      <Sample>html-binding</Sample>
    </SampleGroup>
  </TOC>
</Component>
```
In the sample use the localization keys as placeholders "$$(lbl_Name)":
```
columns: [
	{ headerText: "$$(lbl_Name)", key: "FirstName", dataType: "string", width: "25%" }
]
```

NOTE: The sample string keys should be unique or the Samples Browser will throw a runtime error.

* By default the Samples Browser shows the English versions of the samples. 
If you need to switch the language to Japanese, you have to open the Infragistics.IgniteUI.SamplesBrowser -> Web.config file and locate the `<globalization culture="EN" uiCulture="EN" />` tag, then replace the "EN" with "JA" and restart the server.

Happy Sample browsing!