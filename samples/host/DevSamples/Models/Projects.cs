using Infragistics.Web.Mvc;

namespace IgniteUI.DevSamples.Models;

public sealed class Project
{
    public int ProjectId { get; set; }
    public string Name { get; set; } = "";
    public DateTime StartDate { get; set; }
    public DateTime? EndDate { get; set; }
    public bool IsPostponed { get; set; }
    public IEnumerable<Developer> Developers { get; set; } = [];
}

public sealed class Developer
{
    public int DeveloperId { get; set; }
    public int ProjectId { get; set; }
    public string Name { get; set; } = "";
    public string Position { get; set; } = "";
    public DateTime HireDate { get; set; }
    public decimal? Salary { get; set; }
    public IEnumerable<VirtualMachine> VirtualMachines { get; set; } = [];
}

public sealed class VirtualMachine
{
    public string VirtualMachineId { get; set; } = "";
    public int DeveloperId { get; set; }
    public string OperatingSystem { get; set; } = "";
    public long? DelegatedSpace { get; set; }
    public DateTime? ExpirationDate { get; set; }
}

public sealed class GridViewModel
{
    public required GridModel Grid { get; init; }
}

/// <summary>
/// Projects, their developers and the developers' virtual machines: the hierarchical grid samples' data. The old
/// samples/grid/mvcsamples/UnboundColumns project read them from a database that was not in the repository; these are
/// generated, with the same shape.
/// </summary>
public static class ProjectData
{
    private static readonly string[] Positions = ["Developer", "Senior developer", "Team lead"];
    private static readonly string[] Systems = ["Windows Server 2022", "Ubuntu 24.04", "Debian 12"];

    public static IQueryable<Project> Projects() => Enumerable.Range(1, 8).Select(id => new Project
    {
        ProjectId = id,
        Name = $"Project {id}",
        StartDate = new DateTime(2024, 1, 1).AddDays(id * 17),
        EndDate = id % 3 == 0 ? null : new DateTime(2025, 1, 1).AddDays(id * 23),
        IsPostponed = id % 4 == 0,
        Developers = DevelopersOf(id).ToList(),
    }).AsQueryable();

    public static IQueryable<Developer> Developers() => Enumerable.Range(1, 8).SelectMany(DevelopersOf).AsQueryable();

    public static IQueryable<VirtualMachine> VirtualMachines() => Developers().SelectMany(d => d.VirtualMachines);

    private static IEnumerable<Developer> DevelopersOf(int projectId) => Enumerable.Range(1, 3).Select(n =>
    {
        int id = (projectId - 1) * 3 + n;
        return new Developer
        {
            DeveloperId = id,
            ProjectId = projectId,
            Name = $"Developer {id}",
            Position = Positions[n - 1],
            HireDate = new DateTime(2020, 1, 1).AddDays(id * 41),
            Salary = 50000 + id * 1000,
            VirtualMachines = Enumerable.Range(1, 2).Select(m => new VirtualMachine
            {
                VirtualMachineId = $"vm:{(id - 1) * 2 + m}",
                DeveloperId = id,
                OperatingSystem = Systems[(id + m) % Systems.Length],
                DelegatedSpace = 64L * 1024 * 1024 * 1024 * m,
                ExpirationDate = new DateTime(2027, 1, 1).AddDays(id * 7 + m),
            }).ToList(),
        };
    });
}
