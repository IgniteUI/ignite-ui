using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

/// <summary>
/// Summary description for Product
/// </summary>
public class Product
{
    int _productId;

    public int ProductID
    {
        get { return _productId; }
        set { _productId = value; }
    }
    string _productName;

    public string ProductName
    {
        get { return _productName; }
        set { _productName = value; }
    }
    int _supplierId;

    public int SupplierID
    {
        get { return _supplierId; }
        set { _supplierId = value; }
    }
    int _categoryId;

    public int CategoryID
    {
        get { return _categoryId; }
        set { _categoryId = value; }
    }
    string _quantityPerUnit;

    public string QuantityPerUnit
    {
        get { return _quantityPerUnit; }
        set { _quantityPerUnit = value; }
    }
    decimal _unitPrice;

    public decimal UnitPrice
    {
        get { return _unitPrice; }
        set { _unitPrice = value; }
    }
    int _unitsInStock;

    public int UnitsInStock
    {
        get { return _unitsInStock; }
        set { _unitsInStock = value; }
    }
    int _unitsInOrder;

    public int UnitsInOrder
    {
        get { return _unitsInOrder; }
        set { _unitsInOrder = value; }
    }
    bool _discontinued;

    public bool Discontinued
    {
        get { return _discontinued; }
        set { _discontinued = value; }
    }
	public Product()
	{
    
	}
}