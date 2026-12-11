using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;

namespace IgniteUI.SamplesBrowser.Models.Financial
{
    public class FinancialDataCollection : List<FinancialDataPoint>
    {
        public FinancialDataCollection()
        {
            this.Add(new FinancialDataPoint { Spending = 20, Budget = 60, Label = "$$(lbl_data_financial_administration)", });
            this.Add(new FinancialDataPoint { Spending = 80, Budget = 40, Label = "$$(lbl_data_financial_sales)", });
            this.Add(new FinancialDataPoint { Spending = 80, Budget = 40, Label = "$$(lbl_data_financial_marketing)", });
            this.Add(new FinancialDataPoint { Spending = 20, Budget = 60, Label = "$$(lbl_data_financial_development)", });
            this.Add(new FinancialDataPoint { Spending = 60, Budget = 20, Label = "$$(lbl_data_financial_customersupport)", });
            this.Add(new FinancialDataPoint { Spending = 20, Budget = 60, Label = "$$(lbl_data_financial_it)", });
        }

    }

    public class FinancialDataPoint
    {
        public string Label { get; set; }
        public double Spending { get; set; }
        public double Budget { get; set; }


        public string ToolTip { get { return String.Format("{0}, $$(Spending) {1}, $$(Budget) {2}", Label, Spending, Budget); } }

    }
}