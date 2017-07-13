using Infragistics.IgniteUI.SamplesBrowser.Indexer.Models;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;

namespace Infragistics.IgniteUI.SamplesBrowser.Indexer.Helpers
{
    public class CustomerGuidanceRepository
    {
        CustomerGuidanceContext _context;
        
        public IEnumerable<GuidanceControl> Controls;

        public CustomerGuidanceRepository(string culture)
        {
            _context = new CustomerGuidanceContext(culture);
            this.Controls = GetControls(culture);
        }

        IEnumerable<GuidanceControl> GetControls(string culture)
        {
            string query = @"
                USE [CustomerGuidance.Database]
                SELECT
	                 [ComponentID]
	                , [Component].[Name] AS [ControlName]
	                , [ComponentGroup].[Name" + (culture =="ja"? "JP":"") + @"] AS [GroupName]
	                , [FriendlyName" + (culture == "ja" ? "JP" : "") + @"] AS [FriendlyName]
                    , [IsActive]
                    , [RouteName] 
	                , [GroupID]
	                , [ProductFamilyID]
                FROM 
	                [Component]
                INNER JOIN [ComponentGroup] ON [ComponentGroup].[ComponentGroupID] = [Component].[GroupID]
	
                WHERE 
	                [Component].[ProductFamilyID] = 16";
            return _context.Database.SqlQuery<GuidanceControl>(query).ToList();
        }
    }

    public class CustomerGuidanceContext : DbContext
    {
        public CustomerGuidanceContext(string culture)
            : base("CustomerGuidance-" + culture.ToUpperInvariant())
        { }
    }
}
