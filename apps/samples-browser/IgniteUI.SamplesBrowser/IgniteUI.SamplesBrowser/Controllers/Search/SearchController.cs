using IgniteUI.SamplesBrowser.Application.Model;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace IgniteUI.SamplesBrowser.Controllers
{
	/// <summary>
	/// The search box of the samples menu: /search?query=…&amp;page=…, answered with the _Search partial view, or 204
	/// when nothing matches (sb.js then shows "no results"). See <see cref="SampleSearchIndex"/>.
	/// </summary>
	public class SearchController : Controller
	{
		private readonly ResourceStrings _resources;
		private readonly FileSystemHelper _fileSystem;

		public SearchController(ResourceStrings resources, FileSystemHelper fileSystem)
		{
			_resources = resources;
			_fileSystem = fileSystem;
		}

		public IActionResult Index(string query, int page = 1, int pageSize = 10)
		{
			SearchResults results = SampleSearchIndex.For(_resources, _fileSystem).Search(query, page, pageSize);
			if (results.TotalCount == 0)
				return StatusCode(StatusCodes.Status204NoContent);
			return PartialView("_Search", results);
		}
	}
}
