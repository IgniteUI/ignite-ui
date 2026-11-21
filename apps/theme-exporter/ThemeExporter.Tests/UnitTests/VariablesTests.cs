using System.Linq;
using Infragistics.ThemeExporter.Application.Themes;
using Microsoft.VisualStudio.TestTools.UnitTesting;

namespace Infragistics.ThemeExporter.Tests.UnitTests
{
    /// <summary>
    /// The variables file of the customize page (the port of LessFile): Bootstrap's sections and descriptions, merging a
    /// visitor's variables into a theme's, and refusing values that would make the variables more than data.
    /// </summary>
    [TestClass]
    public class VariablesTests
    {
        private const string Bootstrap =
            "// Superhero\n" +
            "// --------------------------------------------------\n" +
            "\n" +
            "//== Colors\n" +
            "//\n" +
            "//## Gray and brand colors for use across Bootstrap.\n" +
            "\n" +
            "@gray-darker:            lighten(#000, 13.5%); // #222\n" +
            "@brand-primary:         #df691a;\n" +
            "\n" +
            "//== Scaffolding\n" +
            "@body-bg:               #2b3e50;\n" +
            "@font-family-sans-serif: \"Lato\", \"Helvetica Neue\", Helvetica, Arial, sans-serif;\n" +
            "//=== Inverted navbar\n" +
            "@screen-xs-max:         (@screen-sm-min - 1);\n";

        [TestMethod]
        public void ReadsSectionsDescriptionsAndVariables()
        {
            LessVariables variables = LessVariables.Parse(Bootstrap);

            Assert.AreEqual("Superhero", variables.Title);
            CollectionAssert.AreEqual(new[] { "Colors", "Scaffolding" }, variables.Sections.Select(s => s.Name).ToArray());
            Assert.AreEqual("Gray and brand colors for use across Bootstrap.", variables.Sections[0].Description);
            Assert.AreEqual("Define styles", variables.Sections[1].Description, "a section without its own description gets the default");
            CollectionAssert.AreEqual(new[] { "@gray-darker", "@brand-primary" }, variables.Sections[0].Variables.Select(v => v.Name).ToArray());
            Assert.AreEqual("lighten(#000, 13.5%)", variables.Sections[0].Variables[0].Value, "the comment after the value is not part of it");
            Assert.AreEqual("\"Lato\", \"Helvetica Neue\", Helvetica, Arial, sans-serif", variables.Sections[1].Variables[1].Value);
            Assert.AreEqual("(@screen-sm-min - 1)", variables.Sections[1].Variables[2].Value, "\"//===\" is not a section");
            Assert.AreEqual(0, variables.Refused.Count);
        }

        [TestMethod]
        public void AFileWithoutTitleOrSectionsHasItsVariablesInOther()
        {
            LessVariables variables = LessVariables.Parse("@brand-primary: #00aa55;\r\n@body-bg: #fff;\r\n");

            Assert.IsNull(variables.Title);
            Assert.AreEqual("Other", variables.Sections.Single().Name);
            Assert.AreEqual(2, variables.All.Count());
        }

        [TestMethod]
        public void TheVisitorsVariablesApplyToTheThemes()
        {
            LessVariables theme = LessVariables.Parse(Bootstrap);
            LessVariables visitor = LessVariables.Parse("//== Colors\n@brand-primary: #ff00aa;\n//== Mine\n//## My own\n@my-color: #123456;\n@body-bg: #fff;\n");

            LessVariables merged = LessVariables.Merge(theme, visitor);

            Assert.AreEqual("#ff00aa", merged.All.Single(v => v.Name == "@brand-primary").Value);
            Assert.AreEqual("#fff", merged.All.Single(v => v.Name == "@body-bg").Value, "set where the theme has it, in Scaffolding");
            Assert.AreEqual("Scaffolding", merged.Sections.Single(s => s.Variables.Any(v => v.Name == "@body-bg")).Name);
            Assert.AreEqual("lighten(#000, 13.5%)", merged.All.Single(v => v.Name == "@gray-darker").Value, "the theme's value stays where the visitor has none");
            LessSection mine = merged.Sections.Single(s => s.Name == "Mine");
            CollectionAssert.AreEqual(new[] { "@my-color" }, mine.Variables.Select(v => v.Name).ToArray());
            Assert.AreEqual("My own", mine.Description);
            Assert.AreEqual("Gray and brand colors for use across Bootstrap.", merged.Sections[0].Description, "a default description does not replace the theme's");
        }

        [TestMethod]
        public void WritesBackWhatItReads()
        {
            LessVariables variables = LessVariables.Parse(Bootstrap);
            LessVariables again = LessVariables.Parse(variables.ToLess());

            Assert.AreEqual(variables.Title, again.Title);
            CollectionAssert.AreEqual(variables.All.Select(v => v.Name + "=" + v.Value).ToArray(), again.All.Select(v => v.Name + "=" + v.Value).ToArray());
            CollectionAssert.AreEqual(variables.Sections.Select(s => s.Description).ToArray(), again.Sections.Select(s => s.Description).ToArray());
        }

        [TestMethod]
        public void ValuesThatAreMoreThanDataAreRefused()
        {
            string[] refused =
            {
                "red} @import \"c:/windows/win.ini\"; .x{",
                "@import \"x\"",
                "data-uri('../../../../web.config')",
                "image-size(\"x.png\")",
                "url(http://example.com/x.png)",
                "`process.exit()`",
                "\"\\0041\"",
                "red /* comment",
                "red // comment",
                "\"</style><script>alert(1)</script>\"",
                new string('x', 501),
            };
            foreach (string value in refused)
            {
                LessVariables variables = LessVariables.Parse("@brand-primary: " + value + ";\n@body-bg: #fff;\n");
                Assert.IsFalse(variables.All.Any(v => v.Name == "@brand-primary"), value);
                Assert.AreEqual(1, variables.Refused.Count, value);
                StringAssert.StartsWith(variables.Refused[0], "@brand-primary: ");
                Assert.IsTrue(variables.All.Any(v => v.Name == "@body-bg"), "the other variables are read");
            }
        }

        [TestMethod]
        public void BootstrapValuesAreAllowed()
        {
            string[] allowed =
            {
                "lighten(#000, 13.5%)",
                "darken(@brand-primary, 6.5%)",
                "\"Helvetica Neue\", Helvetica, Arial, sans-serif",
                "floor((@font-size-base * 1.7))",
                "~\"calc(100% - 10px)\"",
                "(@screen-sm-min - 1)",
                "rgba(0,0,0,.075)",
                "\"../fonts/\"",
                "1.428571429",
                "fade(#fff, 50%)",
            };
            foreach (string value in allowed)
                Assert.IsNull(LessVariables.Check(value), value);
        }
    }
}
