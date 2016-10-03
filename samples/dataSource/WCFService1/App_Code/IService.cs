using System;
using System.Collections.Generic;
using System.Linq;
using System.Runtime.Serialization;
using System.ServiceModel;
using System.ServiceModel.Web;
using System.Text;

[ServiceContract(Name = "JsonStockService", Namespace = "JsonStockService")]
public interface IJsonStockService
{
    [OperationContract]
    [WebInvoke(Method = "POST",
               BodyStyle = WebMessageBodyStyle.Wrapped,
               ResponseFormat = WebMessageFormat.Json
    )]
    StockQuote GetStockQuotePOST(string symbol);

    [OperationContract]
    [WebInvoke(Method = "GET",
               BodyStyle = WebMessageBodyStyle.Wrapped,
               ResponseFormat = WebMessageFormat.Json
    )]
    StockQuote GetStockQuoteGET(string symbol);

    [OperationContract]
    [WebInvoke(Method = "GET",
               BodyStyle = WebMessageBodyStyle.Bare,
               ResponseFormat = WebMessageFormat.Json
    )]

    List<Product> GetProducts();

    [OperationContract]
    [WebInvoke(Method = "GET",
               BodyStyle = WebMessageBodyStyle.Wrapped,
               ResponseFormat = WebMessageFormat.Xml
    )]

    List<Product> GetProductsXML(string psize, string page);

}
