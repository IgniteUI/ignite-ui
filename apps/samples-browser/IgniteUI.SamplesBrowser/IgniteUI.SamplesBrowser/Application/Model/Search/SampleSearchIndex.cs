using System;
using System.Collections.Concurrent;
using System.Collections.Generic;
using System.Linq;
using System.Net;
using System.Text;
using System.Text.RegularExpressions;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Contracts;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Entities;
using Infragistics.IgniteUI.SamplesBrowser.Shared.Repositories;

namespace IgniteUI.SamplesBrowser.Application.Model
{
	/// <summary>
	/// The samples search (/search), built from the sample metadata in memory. It replaces the Solr collection that
	/// the Indexer project filled at build time: the same documents (every sample of the table of contents and each
	/// control's overview; title, short description and description, tags), one index per language, built on the
	/// first search.
	///
	/// A query is split into words; a sample matches a word when its title, tags or text contain it (ignoring case
	/// and full-width/half-width forms, so Japanese needs no word breaking). Samples that match more of the words
	/// come first, then those with more title and tag matches, then the menu's order.
	/// </summary>
	public sealed class SampleSearchIndex
	{
		private const int MaxQueryLength = 200, MaxTerms = 10, SnippetLength = 300;

		private static readonly ConcurrentDictionary<string, Lazy<SampleSearchIndex>> Indexes =
			new ConcurrentDictionary<string, Lazy<SampleSearchIndex>>(StringComparer.OrdinalIgnoreCase);

		private readonly List<Entry> _entries = new List<Entry>();

		private sealed class Entry
		{
			public string Url;
			public string Title;
			public string Text;
			public string[] Tags;
			public string TitleKey, TextKey;
			public string[] TagKeys;
		}

		/// <summary>The index of the resources' language (built once per language).</summary>
		public static SampleSearchIndex For(IResourceStrings resources, IFileSystem fileSystem)
		{
			return Indexes.GetOrAdd(resources.Culture, _ => new Lazy<SampleSearchIndex>(() => new SampleSearchIndex(resources, fileSystem))).Value;
		}

		private SampleSearchIndex(IResourceStrings resources, IFileSystem fileSystem)
		{
			// Its own table of contents: the one the pages cache is not to be shared with a background build.
			var controls = new ControlRepository(resources.Culture, fileSystem);
			var samples = new SampleRepository(resources.Culture, fileSystem);
			MasterTableOfContents toc = new TableOfContentsRepository(resources, fileSystem).GetMasterTableOfContents();
			toc.Generate(controls, samples);

			var urls = new HashSet<string>(StringComparer.OrdinalIgnoreCase);
			void Add(Sample sample, string text)
			{
				if (sample == null || !urls.Add(sample.Url))
					return;
				string title = sample.IsOverview
					? string.Format(resources.ComponentTitleFormat, resources.ProductTitle, sample.Control.Name)
					: string.Format(resources.SampleTitleFormat, resources.ProductTitle, sample.Title, sample.Control.Name);
				string[] tags = (sample.PageKeywords ?? "").Split(',').Select(t => t.Trim()).Where(t => t.Length > 0).ToArray();
				var entry = new Entry
				{
					Url = sample.Url,
					Title = PlainText(title),
					Text = PlainText(text),
					Tags = tags,
				};
				entry.TitleKey = Key(entry.Title);
				entry.TextKey = Key(entry.Text);
				entry.TagKeys = tags.Select(Key).ToArray();
				_entries.Add(entry);
			}

			void Walk(ITableOfContentsParent parent)
			{
				foreach (ITableOfContentsEntity item in parent.TableOfContents ?? Enumerable.Empty<ITableOfContentsEntity>())
				{
					if (item is Control control)
					{
						Sample overview = samples.GetSample("overview", control);
						if (overview != null)
							Add(overview, overview.ShortDescription + " " + control.Description + " " + overview.Description);
					}
					if (item is Sample sample)
						Add(sample, sample.ShortDescription + " " + sample.Description);
					if (item is ITableOfContentsParent child)
						Walk(child);
				}
			}
			Walk(toc);
		}

		public int Count
		{
			get { return _entries.Count; }
		}

		/// <summary>One page of the samples that match the query; links are relative to the site ("~/control/sample").</summary>
		public SearchResults Search(string query, int page, int pageSize)
		{
			string[] terms = Terms(query);
			var matches = new List<(Entry Entry, int Matched, int Score, int Order)>();
			for (int i = 0; terms.Length > 0 && i < _entries.Count; i++)
			{
				Entry e = _entries[i];
				int matched = 0, score = 0;
				foreach (string term in terms)
				{
					int s = 0;
					if (e.TitleKey.Contains(term, StringComparison.Ordinal))
						s += 5;
					if (e.TagKeys.Any(t => t.Contains(term, StringComparison.Ordinal)))
						s += 3;
					if (e.TextKey.Contains(term, StringComparison.Ordinal))
						s += 1;
					if (s > 0)
					{
						matched++;
						score += s;
					}
				}
				if (matched > 0)
					matches.Add((e, matched, score, i));
			}

			pageSize = Math.Clamp(pageSize, 1, 50);
			page = Math.Max(page, 1);
			string[] originalTerms = OriginalTerms(query);
			return new SearchResults
			{
				Query = query,
				PageIndex = page,
				PageSize = pageSize,
				TotalCount = matches.Count,
				Items = matches
					.OrderByDescending(m => m.Matched).ThenByDescending(m => m.Score).ThenBy(m => m.Order)
					.Skip((page - 1) * pageSize).Take(pageSize)
					.Select(m => new SampleSearchItem
					{
						Link = m.Entry.Url,
						Title = Highlight(m.Entry.Title, originalTerms),
						Content = Highlight(Snippet(m.Entry.Text, originalTerms), originalTerms),
						Keywords = m.Entry.Tags,
					})
					.ToList(),
			};
		}

		/// <summary>The form the text and the query are compared in.</summary>
		private static string Key(string text)
		{
			return (text ?? "").Normalize(NormalizationForm.FormKC).ToLowerInvariant();
		}

		private static string[] Terms(string query)
		{
			return OriginalTerms(query).Select(Key).Distinct().ToArray();
		}

		private static string[] OriginalTerms(string query)
		{
			query = (query ?? "").Normalize(NormalizationForm.FormKC);
			if (query.Length > MaxQueryLength)
				query = query.Substring(0, MaxQueryLength);
			return query.Split((char[])null, StringSplitOptions.RemoveEmptyEntries).Distinct(StringComparer.OrdinalIgnoreCase).Take(MaxTerms).ToArray();
		}

		/// <summary>The text without markup, entities and extra white space (as the Indexer's SanitizeContent).</summary>
		private static string PlainText(string html)
		{
			string text = Regex.Replace(html ?? "", "<[^>]*>", " ");
			text = WebUtility.HtmlDecode(text);
			return Regex.Replace(text, @"\s+", " ").Trim();
		}

		/// <summary>About SnippetLength characters of the text, around the first match when it is further in.</summary>
		private static string Snippet(string text, string[] terms)
		{
			if (text.Length <= SnippetLength)
				return text;
			int first = terms.Select(t => text.IndexOf(t, StringComparison.OrdinalIgnoreCase)).Where(i => i >= 0).DefaultIfEmpty(0).Min();
			int start = first + 40 > SnippetLength ? Math.Max(0, first - SnippetLength / 3) : 0;
			int length = Math.Min(SnippetLength, text.Length - start);
			return (start > 0 ? "… " : "") + text.Substring(start, length).Trim() + (start + length < text.Length ? " …" : "");
		}

		/// <summary>HTML: the text encoded, with the query's words in &lt;em&gt;.</summary>
		private static string Highlight(string text, string[] terms)
		{
			if (terms.Length == 0)
				return WebUtility.HtmlEncode(text);
			var pattern = new Regex(string.Join("|", terms.OrderByDescending(t => t.Length).Select(Regex.Escape)),
				RegexOptions.IgnoreCase | RegexOptions.CultureInvariant);
			var html = new StringBuilder();
			int last = 0;
			foreach (Match m in pattern.Matches(text))
			{
				html.Append(WebUtility.HtmlEncode(text.Substring(last, m.Index - last)));
				html.Append("<em>").Append(WebUtility.HtmlEncode(m.Value)).Append("</em>");
				last = m.Index + m.Length;
			}
			html.Append(WebUtility.HtmlEncode(text.Substring(last)));
			return html.ToString();
		}
	}
}
