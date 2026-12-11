# Third-party notices

This repository includes code that comes from third parties. Each entry says where the code is, where it comes
from and under which terms it is published.

## Dynamic LINQ sample (Microsoft)

- **Where:** `Grid/Filtering/FilteringExtensions.cs` of both wrappers
  (`packages/mvc/Infragistics.Web.Mvc` and
  `packages/mvc/Infragistics.Web.AspNetCore/src/Infragistics.Web.AspNetCore`): the string-based query methods of
  `FilteringExtensions` (`Where`, `Select`, `OrderBy`, `Take`, `Skip`, `GroupBy`, `Any`, `Count`) and everything
  from `DynamicClass` to the end of the file.
- **Origin:** `Dynamic.cs` of the Dynamic Query sample in the Visual Studio 2008 C# samples
  (`CSharpSamples.zip\LinqSamples\DynamicQuery`), with changes. The sample itself states no license.
- **Terms:** Microsoft publishes the same code in the .NET Reference Source
  (`System.Web.Extensions/ui/WebControls/Dynamic.cs`, <https://github.com/microsoft/referencesource>) under the
  MIT License:

```
The MIT License (MIT)

Copyright (c) Microsoft Corporation

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```
