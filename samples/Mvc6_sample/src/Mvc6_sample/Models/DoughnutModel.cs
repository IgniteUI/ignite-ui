using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;

namespace Mvc6_sample.Models
{
    public class ProductItem
    {
        public string ProductCategory { get; set; }
        public int Index { get; set; }
    }

    public class ProductItemCollection : List<ProductItem>
    {
        public ProductItemCollection()
        {
            this.Add(new ProductItem { ProductCategory = "Footwear", Index = 1498 });
            this.Add(new ProductItem { ProductCategory = "Clothing", Index = 1389 });
            this.Add(new ProductItem { ProductCategory = "Books", Index = 352 });
            this.Add(new ProductItem { ProductCategory = "Accessories", Index = 273 });
            this.Add(new ProductItem { ProductCategory = "Equipment", Index = 100 });
        }
    }


}
