using Infragistics.Web.Mvc;
using Microsoft.VisualStudio.TestTools.UnitTesting;
using System;
using System.Web.Mvc;
using System.Collections.Generic;
using System.Linq;

namespace Infragistics.Web.Mvc3.Test
{
    [TestClass()]
    public class TreeTests
    {
        // {0} - tree ID
        // {1} - tree options object
        private const string TREE_TEMPLATE = "<div id=\"{0}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igTree({1});}});</script>";

        // {0} - tree ID
        private const string TREE_ALL_OPTIONS_TEMPLATE = "<div id=\"{0}\"></div>\r\n<script type=\"text/javascript\">$(function () {{$('#{0}').igTree({{ width: '200px', height: '300px', checkboxMode: 'off', singleBranchExpand: false, hotTracking: true, parentNodeImageUrl: 'http://url1', parentNodeImageClass: 'parentClass', parentNodeImageTooltip: 'tooltip1', leafNodeImageUrl: 'http://url2', leafNodeImageClass: 'leafClass', leafNodeImageTooltip: 'tooltip2', animationDuration: 200, pathSeparator: '.', dataSourceUrl: 'http://url3', dataSourceType: 'json', responseDataKey: 'd', responseDataType: 'json', initialExpandDepth: 0, loadOnDemand: true, bindings: {{ textKey: 'Text', valueKey: 'Value', imageUrlKey: 'ImageUrl', navigateUrlKey: 'URL', targetKey: 'Target', primaryKey: 'Primary', nodeContentTemplate: '<div>${{Template}}</div>', childDataProperty: 'Nodes', bindings: {{ textKey: 'Text2' }} }} }});}});</script>";

        private TreeModel SetAllOptionsModel(TreeModel tree)
        {
            tree.ID = "id1";
            tree.Width = "200px";
            tree.Height = "300px";
            tree.CheckboxMode = CheckboxMode.Off;
            tree.SingleBranchExpand = false;
            tree.HotTracking = true;
            tree.ParentNodeImageUrl = "http://url1";
            tree.ParentNodeImageClass = "parentClass";
            tree.ParentNodeImageTooltip = "tooltip1";
            tree.LeafNodeImageUrl = "http://url2";
            tree.LeafNodeImageClass = "leafClass";
            tree.LeafNodeImageTooltip = "tooltip2";
            tree.AnimationDuration = 200;
            tree.PathSeparator = '.';
            tree.DataSourceUrl = "http://url3";
            tree.DataSourceType = "json";
            tree.ResponseDataKey = "d";
            tree.ResponseDataType = "json";
            tree.InitialExpandDepth = 0;
            tree.LoadOnDemand = true;
            tree.Bindings = new TreeBindings();
            tree.Bindings.TextKey = "Text";
            tree.Bindings.ValueKey = "Value";
            tree.Bindings.ImageUrlKey = "ImageUrl";
            tree.Bindings.NavigateUrlKey = "URL";
            tree.Bindings.TargetKey = "Target";
            tree.Bindings.PrimaryKey = "Primary";
            tree.Bindings.NodeContentTemplate = "<div>${Template}</div>";
            tree.Bindings.ChildDataProperty = "Nodes";
            tree.Bindings.Bindings = new TreeBindings();
            tree.Bindings.Bindings.TextKey = "Text2";
            return tree;
        }

        private TreeWrapper SetAllOptionsWrapper(TreeWrapper tree)
        {
            return tree.ID("id1")
                       .Width("200px")
                       .Height("300px")
                       .CheckboxMode(CheckboxMode.Off)
                       .SingleBranchExpand(false)
                       .HotTracking(true)
                       .ParentNodeImageUrl("http://url1")
                       .ParentNodeImageClass("parentClass")
                       .ParentNodeImageTooltip("tooltip1")
                       .LeafNodeImageUrl("http://url2")
                       .LeafNodeImageClass("leafClass")
                       .LeafNodeImageTooltip("tooltip2")
                       .AnimationDuration(200)
                       .PathSeparator('.')
                       .DataSourceUrl("http://url3")
                       .DataSourceType("json")
                       .ResponseDataKey("d")
                       .ResponseDataType("json")
                       .InitialExpandDepth(0)
                       .LoadOnDemand(true)
                       .Bindings( b => {
                            b.TextKey("Text").ValueKey("Value").ImageUrlKey("ImageUrl").NavigateUrlKey("URL").TargetKey("Target").PrimaryKey("Primary").NodeContentTemplate("<div>${Template}</div>").ChildDataProperty("Nodes").Bindings(b1 =>
                            {
                                b1.TextKey("Text2");
                            });
            });
        }

        [TestMethod()]
        public void TreeNullIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Tree(null, new TreeModel()));
        }

        [TestMethod()]
        public void TreeEmptyIdFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentException>(
                () => helper.Infragistics().Tree("", new TreeModel()));
        }

        [TestMethod()]
        public void TreeNullModelFail()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act & Assert
            ExceptionHelper.ExpectException<ArgumentNullException>(
                () => helper.Infragistics().Tree("vp1", null));
        }

        [TestMethod()]
        public void TreeModelNoOptions()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Tree().Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "Tree1", ""), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeWrapperNoOptions()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Tree().Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "Tree1", ""), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeModelAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            MvcHtmlString html = helper.Infragistics().Tree(SetAllOptionsModel(new TreeModel()));
            TestHelper.AssertEqualHtml(string.Format(TREE_ALL_OPTIONS_TEMPLATE, "id1"), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeWrapperAllOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            MvcHtmlString html = SetAllOptionsWrapper(helper.Infragistics().Tree()).Render();
            TestHelper.AssertEqualHtml(string.Format(TREE_ALL_OPTIONS_TEMPLATE, "id1"), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeIDWithDots()
        {
            //Arrange
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            //Act
            MvcHtmlString html = helper.Infragistics().Tree().ID("ig.tree").Render();

            //Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "ig.tree", ""), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeModelSettingBindingsOnly()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            // Setup tree bindings
            TreeModel tree = new TreeModel();
            tree.ID = "ProductsTree";
            tree.Bindings = new TreeBindings();
            tree.Bindings.TextKey = "ProductName";
            tree.Bindings.PrimaryKey = "ProductID";
            tree.Bindings.ChildDataProperty = "Purchases";
            tree.Bindings.Bindings = new TreeBindings();
            tree.Bindings.Bindings.PrimaryKey = "PurchaseID";
            tree.Bindings.Bindings.TextKey = "PurchaseDescription";

            MvcHtmlString html = helper.Infragistics().Tree(tree);

            // Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "ProductsTree", "{ bindings: { textKey: 'ProductName', primaryKey: 'ProductID', childDataProperty: 'Purchases', bindings: { primaryKey: 'PurchaseID', textKey: 'PurchaseDescription' } } }"), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeWrapperSettingBindingsOnly()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            // Setup tree bindings
            TreeWrapper tree = new TreeWrapper(helper);
            tree.ID("ProductsTree").Bindings(b =>
            {
                b.TextKey("ProductName").PrimaryKey("ProductID").ChildDataProperty("Purchases").Bindings(b1 =>
                {
                    b1.PrimaryKey("PurchaseID").TextKey("PurchaseDescription");
                });
            });

            MvcHtmlString html = tree.Render();

            // Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "ProductsTree", "{ bindings: { textKey: 'ProductName', primaryKey: 'ProductID', childDataProperty: 'Purchases', bindings: { primaryKey: 'PurchaseID', textKey: 'PurchaseDescription' } } }"), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeModelSettingIndividualOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            // Setup tree bindings
            TreeModel tree = new TreeModel();
            tree.ID = "ProductsTree";
            tree.Width = "200px";
            tree.Height = "100%";
            tree.HotTracking = false;
            tree.SingleBranchExpand = true;
            tree.CheckboxMode = CheckboxMode.TriState;

            MvcHtmlString html = helper.Infragistics().Tree(tree);

            // Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "ProductsTree", "{ width: '200px', height: '100%', hotTracking: false, singleBranchExpand: true, checkboxMode: 'tristate' }"), html.ToHtmlString());
        }

        [TestMethod()]
        public void TreeWrapperSettingIndividualOptions()
        {
            HtmlHelper<object> helper = MvcHelper.GetHtmlHelper();

            // Setup tree bindings
            TreeWrapper tree = new TreeWrapper(helper);
            tree.ID("ProductsTree").Width("200px").Height("100%").HotTracking(false).SingleBranchExpand(true).CheckboxMode(CheckboxMode.TriState);

            MvcHtmlString html = tree.Render();

            // Assert
            TestHelper.AssertEqualHtml(string.Format(TREE_TEMPLATE, "ProductsTree", "{ width: '200px', height: '100%', hotTracking: false, singleBranchExpand: true, checkboxMode: 'tristate' }"), html.ToHtmlString());
        }
    }
}
