using IgniteUI.SamplesBrowser.Models;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.SignalR;
using Newtonsoft.Json;
using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.IO;
using System.Linq;
using System.Threading;
using System.Threading.Tasks;

namespace IgniteUI.SamplesBrowser.Hubs
{
	/// <summary>
	/// The hub of grid/binding-real-time-data (/realtimedata). Each connection gets its own copy of the stock data;
	/// while its feed runs, a few random stocks change price every refresh period and are sent to it as "updateData".
	///
	/// ASP.NET SignalR 2 kept the hub instance usable from the timer; ASP.NET Core creates a hub per call, so the
	/// feeds live in <see cref="RealTimeDataFeeds"/> and reach the page through IHubContext.
	/// </summary>
	public class RealTimeData : Hub
	{
		private readonly RealTimeDataFeeds _feeds;

		public RealTimeData(RealTimeDataFeeds feeds)
		{
			_feeds = feeds;
		}

		public override Task OnConnectedAsync()
		{
			_feeds.Add(Context.ConnectionId);
			return base.OnConnectedAsync();
		}

		public override Task OnDisconnectedAsync(Exception exception)
		{
			_feeds.Remove(Context.ConnectionId);
			return base.OnDisconnectedAsync(exception);
		}

		public Task InitData()
		{
			List<StockData> data = _feeds.GetData(Context.ConnectionId);
			return data == null ? Task.CompletedTask : Clients.Caller.SendAsync("initGrid", data);
		}

		public void StartFeed(int refreshPeriod)
		{
			_feeds.Start(Context.ConnectionId, refreshPeriod);
		}

		public void StopFeed()
		{
			_feeds.Stop(Context.ConnectionId);
		}
	}

	/// <summary>The data and timer of each connection to <see cref="RealTimeData"/> (a singleton).</summary>
	public sealed class RealTimeDataFeeds
	{
		/// <summary>The sample offers 500 to 3,000 ms.</summary>
		private const int MinRefreshPeriod = 100, MaxRefreshPeriod = 60000;

		private readonly IHubContext<RealTimeData> _hub;
		private readonly string _dataPath;
		private readonly ConcurrentDictionary<string, Feed> _feeds = new ConcurrentDictionary<string, Feed>();

		private sealed class Feed
		{
			public readonly object Lock = new object();
			public List<StockData> Data;
			public Timer Timer;
		}

		public RealTimeDataFeeds(IHubContext<RealTimeData> hub, IWebHostEnvironment environment)
		{
			_hub = hub;
			_dataPath = Path.Combine(environment.ContentRootPath, "data-files", "stockData.js");
		}

		public void Add(string connectionId)
		{
			var data = JsonConvert.DeserializeObject<List<StockData>>(File.ReadAllText(_dataPath));
			_feeds[connectionId] = new Feed { Data = data };
		}

		public void Remove(string connectionId)
		{
			if (_feeds.TryRemove(connectionId, out Feed feed))
			{
				lock (feed.Lock)
				{
					feed.Timer?.Dispose();
					feed.Timer = null;
				}
			}
		}

		public List<StockData> GetData(string connectionId)
		{
			if (!_feeds.TryGetValue(connectionId, out Feed feed))
				return null;
			lock (feed.Lock)
				return feed.Data.Select(Copy).ToList();
		}

		/// <summary>What is sent is a copy: the timer changes the stocks while the message may still be written.</summary>
		private static StockData Copy(StockData s)
		{
			return new StockData
			{
				ID = s.ID,
				CompanyName = s.CompanyName,
				Price = s.Price,
				Change = s.Change,
				Volume = s.Volume,
				ValueChangesList = s.ValueChangesList?.Select(Copy).ToList(),
			};
		}

		public void Start(string connectionId, int refreshPeriod)
		{
			if (!_feeds.TryGetValue(connectionId, out Feed feed))
				return;
			refreshPeriod = Math.Clamp(refreshPeriod, MinRefreshPeriod, MaxRefreshPeriod);
			lock (feed.Lock)
			{
				feed.Timer?.Dispose();
				feed.Timer = new Timer(_ => Update(connectionId, feed), null, refreshPeriod, refreshPeriod);
			}
		}

		public void Stop(string connectionId)
		{
			if (!_feeds.TryGetValue(connectionId, out Feed feed))
				return;
			lock (feed.Lock)
			{
				feed.Timer?.Dispose();
				feed.Timer = null;
			}
		}

		private void Update(string connectionId, Feed feed)
		{
			List<StockData> changed;
			lock (feed.Lock)
			{
				if (feed.Timer == null)
					return;
				changed = GenerateNewData(feed.Data).Select(Copy).ToList();
			}
			// Not awaited: the timer callback cannot wait. A closed connection is removed by OnDisconnectedAsync.
			_ = _hub.Clients.Client(connectionId).SendAsync("updateData", changed);
		}

		/// <summary>Changes the price of one to four random stocks, as the MVC 5 hub did.</summary>
		private static List<StockData> GenerateNewData(List<StockData> data)
		{
			Random random = Random.Shared;
			List<StockData> newData = new List<StockData>();

			int numberOfRecsToUpdate = random.Next(1, 5);
			List<int> indexesToUpdate = new List<int>();
			for (int i = 0; i < numberOfRecsToUpdate; i++)
			{
				var randValue = random.Next(0, data.Count);
				if (indexesToUpdate.Contains(randValue))
				{
					randValue = random.Next(0, data.Count);
				}
				indexesToUpdate.Add(randValue);
				var currData = data.ElementAt(randValue);
				var newValues = GenerateNewPrice(currData.Price, random);
				currData.Price = newValues["Price"];
				currData.Change = newValues["ChangePercent"];
				currData.ValueChangesList.RemoveAt(0);
				currData.ValueChangesList.Add(new StockData() { Price = newValues["Price"] });
				newData.Add(currData);
			}
			return newData;
		}

		private static Dictionary<string, double> GenerateNewPrice(double oldPrice, Random random)
		{
			double rnd = random.NextDouble();
			int volatility = 2;

			double changePercent = 2 * volatility * rnd;
			if (changePercent > volatility)
			{
				changePercent -= (2 * volatility);
			}

			double changeAmount = oldPrice * (changePercent / 100);
			double newPrice = oldPrice + changeAmount;

			return new Dictionary<string, double>
			{
				{ "Price", Math.Round(newPrice, 2) },
				{ "ChangePercent", Math.Round(changePercent, 2) },
			};
		}
	}
}
