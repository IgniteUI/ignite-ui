using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.ServiceModel;
using System.ServiceModel.Web;
using System.Text;
using System.Data;
using System.Data.Sql;
using System.Data.OleDb;
using System.Data.SqlClient;
using System.Web;

// NOTE: You can use the "Rename" command on the "Refactor" menu to change the class name "Service" in code, svc and config file together.
public class JsonStockService : IJsonStockService
{
    
    public StockQuote GetStockQuotePOST(string symbol)
    {
       // connect to some real web service for stock quotes 
        net.webservicex.www.StockQuote service = new net.webservicex.www.StockQuote();
        string response =  service.GetQuote(symbol);

        // parse the reseponse and fill a StockQuote class

        StockQuote q = new StockQuote();

        return q;
    }

    public StockQuote GetStockQuoteGET(string symbol)
    {
        try
        {
            // connect to some real web service for stock quotes 
            net.webservicex.www.StockQuote service = new net.webservicex.www.StockQuote();
            string response = service.GetQuote(symbol);

        }
        catch (Exception e)
        {

        }
        // parse the reseponse and fill a StockQuote class

        StockQuote q = new StockQuote();
        /*
        StockQuote q = new StockQuote();
        q.Company = "MSFT";
        q.LastPrice = 10.4;
        q.LastQuoteTime = new DateTime().ToString();
        q.NextChange = 4.4;
        q.OpenPrice = 10.2;
        q.Symbol = "MSFT";
        q.LastQuoteTimeString = new DateTime().ToLongDateString();
        */

        return q;
    }


    public List<Product> GetProducts()
    {
        List<Product> products = new List<Product>();
        // get northwind products
        string mySelectQuery = "SELECT * from Products";

        SqlConnection conn = new SqlConnection(@"Data Source=IGBGSOFASP15\SQLEXPRESS;Initial Catalog=Northwind;Integrated Security=True");
        SqlCommand command = conn.CreateCommand();
        command.CommandText = mySelectQuery;

        try
        {
            conn.Open();

            SqlDataReader reader = command.ExecuteReader();

            while (reader.Read())
            {
                Product p = new Product();
                p.ProductID = (int)reader[0];
                p.ProductName = (string)reader[1];
                p.SupplierID =(int)reader[2];
                p.CategoryID = (int)reader[3];
                p.QuantityPerUnit = (string)reader[4];
                p.UnitPrice = (decimal)reader[5];
                p.UnitsInStock = (short)reader[6];
                p.UnitsInOrder = (short)reader[7];
                p.Discontinued = (bool)reader[9];

                products.Add(p);
            }
            reader.Close();
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }

        return products;
    }

    public List<Product> GetProductsXML(string psize, string page)
    {
        List<Product> products = new List<Product>();
        // get northwind products
        string mySelectQuery = "SELECT * from Products";

        SqlConnection conn = new SqlConnection(@"Data Source=IGBGSOFASP15\SQLEXPRESS;Initial Catalog=Northwind;Integrated Security=True");
        SqlCommand command = conn.CreateCommand();
        command.CommandText = mySelectQuery;

        try
        {
            conn.Open();

            SqlDataReader reader = command.ExecuteReader();

            while (reader.Read())
            {
                Product p = new Product();
                p.ProductID = (int)reader[0];
                p.ProductName = (string)reader[1];
                p.SupplierID = (int)reader[2];
                p.CategoryID = (int)reader[3];
                p.QuantityPerUnit = (string)reader[4];
                p.UnitPrice = (decimal)reader[5];
                p.UnitsInStock = (short)reader[6];
                p.UnitsInOrder = (short)reader[7];
                p.Discontinued = (bool)reader[9];

                products.Add(p);
            }
            reader.Close();
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex.Message);
        }

        return products;
    }
}
