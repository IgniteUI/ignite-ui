using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

/// <summary>
/// Summary description for Class1
/// </summary>
public class StockQuote
{

    private string _company;
    private double _lastPrice;
    private string _lastQuoteTime;
    private string _lastQuoteTimeString;
    private double _nextChange;
    private double _openPrice;
    private string _symbol;

	public StockQuote()
	{
	
	}

    public string Company
    {
        get
        {
            return this._company;
        }

        set
        {
            this._company = value;
        }
    }

    public double LastPrice
    {
        get
        {
            return this._lastPrice;
        }

        set
        {
            this._lastPrice = value;
        }
    }

    public string LastQuoteTime
    {
        get
        {
            return this._lastQuoteTime;
        }

        set
        {
            this._lastQuoteTime = value;
        }
    }

    public string LastQuoteTimeString
    {
        get
        {
            return this._lastQuoteTimeString;
        }
        set
        {
            this._lastQuoteTimeString = value;
        }
    }

    public double NextChange
    {
        get
        {
            return this._nextChange;
        }

        set
        {
            this._nextChange = value;
        }
    }

    public double OpenPrice
    {
        get
        {
            return this._openPrice;
        }

        set
        {
            this._openPrice = value;
        }
    }

    public string Symbol
    {
        get
        {
            return this._symbol;
        }

        set
        {
            this._symbol = value;
        }
    }
}