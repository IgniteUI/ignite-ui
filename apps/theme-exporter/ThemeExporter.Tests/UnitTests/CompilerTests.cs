using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Text.RegularExpressions;
using Infragistics.ThemeExporter.Application.Themes;
using Infragistics.ThemeExporter.Tests.Fixtures;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ThemeExporter.Tests.UnitTests
{
    /// <summary>
    /// The compiler, on the product's real Bootstrap 3 themes: a theme's own variables give the theme the product ships,
    /// a visitor's variables change it, and nothing but the theme's own files is ever read.
    /// </summary>
    [TestClass]
    public class CompilerTests
    {
        private static ThemeCompiler _compiler;

        [ClassInitialize]
        public static void Start(TestContext context)
        {
            _compiler = Product.Compiler();
        }

        /// <summary>
        /// The same selectors, properties and colors as the shipped infragistics.theme.css. The text differs: the product
        /// builds its themes with less.js and an optimizer that merges rules and shortens values, the generator with
        /// dotless, as the MVC 5 app did.
        /// </summary>
        [TestMethod]
        public void EachThemesOwnVariablesGiveTheShippedTheme()
        {
            foreach (string theme in ProductThemes.Names)
            {
                EffectiveCss shipped = EffectiveCss.Parse(Product.Themes.ReadShippedCss(theme));
                EffectiveCss compiled = EffectiveCss.Parse(_compiler.Compile(theme, _compiler.Variables(theme, null)));

                List<string> missing = shipped.Declarations.Keys.Where(k => !compiled.Declarations.ContainsKey(k)).Select(k => $"{k.Context}{k.Selector} {{{k.Property}}}").ToList();
                Assert.AreEqual(0, missing.Count, $"{theme}: declarations of the shipped theme that the compiled one lacks: {string.Join(" | ", missing.Take(10))}");

                var compiledColors = compiled.ColorsByFamily();
                List<string> colors = shipped.ColorsByFamily()
                    .Where(c => !c.Value.SetEquals(compiledColors[c.Key]))
                    .Select(c => $"{c.Key.Selector} {{{c.Key.Family}}}: {string.Join(" ", c.Value)} / {string.Join(" ", compiledColors[c.Key])}").ToList();
                Assert.AreEqual(0, colors.Count, $"{theme}: selectors whose colors differ: {string.Join(" | ", colors.Take(10))}");
            }
        }

        /// <summary>The comparison above is not blind: another theme's colors differ throughout.</summary>
        [TestMethod]
        public void TheComparisonTellsThemesApart()
        {
            var flatly = EffectiveCss.Parse(Product.Themes.ReadShippedCss("flatly")).ColorsByFamily();
            var defaultColors = EffectiveCss.Parse(_compiler.Compile("default", _compiler.Variables("default", null))).ColorsByFamily();
            int differing = flatly.Count(c => defaultColors.TryGetValue(c.Key, out var other) && !c.Value.SetEquals(other));
            Assert.IsTrue(differing > 100, "differing: " + differing);
        }

        [TestMethod]
        public void AVisitorsColorChangesTheTheme()
        {
            LessVariables variables = _compiler.Variables("default", LessVariables.Parse("@brand-primary: #ff00aa;"));
            string css = _compiler.Compile("default", variables);
            string shipped = _compiler.Compile("default", _compiler.Variables("default", null));

            int count(string text, string color) => Regex.Matches(text, color, RegexOptions.IgnoreCase).Count;
            Assert.IsTrue(count(css, "#ff00aa") + count(css, "#f0a\\b") > 10, "the brand color is used throughout the theme");
            Assert.IsTrue(count(css, "#428bca") < count(shipped, "#428bca"), "in place of Bootstrap's");
            StringAssert.StartsWith(css, File.ReadAllText(Path.Combine(Product.Themes.ThemeFolder("default"), "icons-styles.css")), "icons-styles.css comes first");
        }

        [TestMethod]
        public void AnUploadedFileCompilesWithTheDefaultTheme()
        {
            LessVariables uploaded = LessVariables.Parse("@brand-primary: #00aa55;");
            string css = _compiler.Compile(ProductThemes.CustomTheme, _compiler.Variables(ProductThemes.CustomTheme, uploaded));
            StringAssert.Contains(css, "#00aa55");
        }

        [TestMethod]
        public void VariablesThatDoNotCompileSaySo()
        {
            LessVariables variables = _compiler.Variables("default", LessVariables.Parse("@brand-primary: lighten(@no-such-variable, 10%);"));
            var error = Assert.ThrowsExactly<ThemeCompileException>(() => _compiler.Compile("default", variables));
            StringAssert.Contains(error.Message, "no-such-variable");
        }

        [TestMethod]
        public void TheSameVariablesCompileOnce()
        {
            LessVariables variables = _compiler.Variables("flatly", LessVariables.Parse("@brand-primary: #abcdef;"));
            Assert.AreSame(_compiler.Compile("flatly", variables), _compiler.Compile("flatly", _compiler.Variables("flatly", LessVariables.Parse("@brand-primary: #abcdef;"))));
        }

        [TestMethod]
        public void DotlessCannotReadFiles()
        {
            var reader = new ThemeCompiler.RefusingFileReader();
            Assert.IsFalse(reader.DoesFileExist("web.config"));
            Assert.ThrowsExactly<ThemeCompileException>(() => reader.GetFileContents("web.config"));
            Assert.ThrowsExactly<ThemeCompileException>(() => reader.GetBinaryFileContents("web.config"));
        }

        [TestMethod]
        public void OnlyTheThemesKnownImportsAreInlined()
        {
            string folder = Path.Combine(Path.GetTempPath(), "te-tests-" + Guid.NewGuid().ToString("N"));
            Directory.CreateDirectory(Path.Combine(folder, "modules"));
            try
            {
                foreach (string file in new[] { "ignite-ui-variables.less", "mixins.less", "framework.less" })
                    File.WriteAllText(Path.Combine(folder, file), "");
                File.WriteAllText(Path.Combine(folder, "modules", "modules.less"), "@import \"../../../secret.less\";");
                File.WriteAllText(Path.Combine(folder, "infragistics.theme.less"),
                    "@import \"variables.less\"; @import \"ignite-ui-variables\"; @import \"mixins.less\"; @import \"framework.less\"; @import \"modules/modules.less\";");
                Assert.ThrowsExactly<InvalidDataException>(() => ThemeCompiler.ComposeLess(folder, ""), "a module outside the modules folder");

                File.WriteAllText(Path.Combine(folder, "modules", "modules.less"), "");
                File.WriteAllText(Path.Combine(folder, "infragistics.theme.less"), "@import \"variables.less\"; @import \"elsewhere.less\";");
                Assert.ThrowsExactly<InvalidDataException>(() => ThemeCompiler.ComposeLess(folder, ""), "an import the generator does not know");
            }
            finally
            {
                Directory.Delete(folder, recursive: true);
            }
        }

        [TestMethod]
        public void ThePreviewsUrlsPointIntoTheThemeFolder()
        {
            string css = "a{background:url(images/ui-icons.png)}b{src:url('../../../structure/fonts/jquery-ui.ttf?uyccen#x')}c{background:url(data:image/png;base64,AA==)}d{background:url(/x.png)}e{background:url(https://example.com/y.png)}";
            string preview = ThemeCompiler.ForPreview(css, "/bootstrap-theme-generator/igniteui/css/themes/bootstrap3/default/");

            StringAssert.Contains(preview, "url('/bootstrap-theme-generator/igniteui/css/themes/bootstrap3/default/images/ui-icons.png')");
            StringAssert.Contains(preview, "url('/bootstrap-theme-generator/igniteui/css/structure/fonts/jquery-ui.ttf?uyccen#x')");
            StringAssert.Contains(preview, "url(data:image/png;base64,AA==)");
            StringAssert.Contains(preview, "url(/x.png)");
            StringAssert.Contains(preview, "url(https://example.com/y.png)");
        }
    }
}
