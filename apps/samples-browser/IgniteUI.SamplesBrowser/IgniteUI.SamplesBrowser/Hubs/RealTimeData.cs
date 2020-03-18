using IgniteUI.SamplesBrowser.Models;
using Microsoft.AspNet.SignalR;
using Newtonsoft.Json;
using System;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Web;

namespace IgniteUI.SamplesBrowser.Hubs
{
	public class RealTimeData:Hub
	{
		private static Dictionary<string, Dictionary<string,object>> _connectionToTimerMapping =
new Dictionary<string, Dictionary<string, object>>();
		
		public override System.Threading.Tasks.Task OnConnected()
		{
			string connectionId = Context.ConnectionId;
			Timer t = new Timer(UpdateData, null, Timeout.Infinite, Timeout.Infinite);

			var path = System.Web.Hosting.HostingEnvironment.MapPath("~/data-files/stockData.js");
			List<StockData> data = JsonConvert.DeserializeObject<List<StockData>>(File.ReadAllText(path));

			Dictionary<string, object> connectionSpecificData = new Dictionary<string, object>();
			connectionSpecificData.Add("timer", t);
			connectionSpecificData.Add("data", data);

			_connectionToTimerMapping.Add(connectionId, connectionSpecificData);
			return base.OnConnected();
		}

		public override System.Threading.Tasks.Task OnDisconnected(bool stopCalled)
		{
			_connectionToTimerMapping.Remove(Context.ConnectionId);
			return base.OnDisconnected(stopCalled);
		}

		public void InitData()
		{
			if (_connectionToTimerMapping.Keys.Contains(Context.ConnectionId))
			{
				Clients.Caller.initGrid(_connectionToTimerMapping[Context.ConnectionId]["data"]);
			}
		}

		public void StartFeed(int refreshPeriod)
		{
			if (_connectionToTimerMapping.Keys.Contains(Context.ConnectionId))
			{
				Timer t = (Timer)_connectionToTimerMapping[Context.ConnectionId]["timer"];
				t = new Timer(UpdateData, null, refreshPeriod, refreshPeriod);
				_connectionToTimerMapping[Context.ConnectionId]["timer"] = t;
			}
		}
		public void StopFeed()
		{
			//check if connection has not dropped.
			if (_connectionToTimerMapping.Keys.Contains(Context.ConnectionId))
			{
				Timer t = (Timer)_connectionToTimerMapping[Context.ConnectionId]["timer"];
				t.Change(Timeout.Infinite, Timeout.Infinite);
				_connectionToTimerMapping[Context.ConnectionId]["timer"] = t;
			}
		}

		private void UpdateData(object state)
		{
			//check if connection has not dropped.
			if (_connectionToTimerMapping.Keys.Contains(Context.ConnectionId))
			{
				var data = GenerateNewData();
				Clients.Caller.updateData(data);
			}
		}

		private object GenerateNewData()
		{
			List<StockData> data = (List<StockData>)_connectionToTimerMapping[Context.ConnectionId]["data"];

			Random random = new Random();
			List<StockData> newData = new List<StockData>();

			int numberOfRecsToUpdate = random.Next(1, 5);
			List<int> indexesToUpdate = new List<int>();
			for (int i = 0; i < numberOfRecsToUpdate; i++) {
				var randValue = random.Next(0, data.Count);
				if (indexesToUpdate.Contains(randValue)) {
					randValue = random.Next(0, data.Count);
				}
				indexesToUpdate.Add(randValue);
				var currData = data.ElementAt(randValue);
				var newValues = GenerateNewPrice(currData.Price);
				currData.Price = newValues["Price"];
				currData.Change = newValues["ChangePercent"];
				currData.ValueChangesList.RemoveAt(0);
				currData.ValueChangesList.Add(new StockData() { Price = newValues["Price"] });
				newData.Add(currData);
			}
			return newData;
		}

		private Dictionary<string, double> GenerateNewPrice(double oldPrice)
		{
			Random random = new Random();
			double rnd = random.NextDouble();
			int volatility = 2;
			double newPrice = 0;

			double changePercent = 2 * volatility * rnd;
			if (changePercent > volatility)
			{
				changePercent -= (2 * volatility);
			}

			double changeAmount = oldPrice * (changePercent / 100);
			newPrice = oldPrice + changeAmount;

			Dictionary<string, double> result = new Dictionary<string,double>();
			result.Add("Price", Math.Round(newPrice, 2));
			result.Add("ChangePercent", Math.Round(changePercent, 2));

			return result;
		}
	}
}