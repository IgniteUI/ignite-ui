namespace IgniteUiScaffolder.Models
{
    using System;

    public class IgniteUiVersion
    {
        public IgniteUiVersion(string version, string installLocation)
        {
            this.Version = version;
            this.InstallLocation = installLocation;
        }

        public string Version { get; set; }

        public string InstallLocation { get; set; }

        public override int GetHashCode()
        {
            return this.Version.GetHashCode();
        }

        public override bool Equals(object obj)
        {
            var version = obj as IgniteUiVersion;

            if (version == null)
            {
                throw new InvalidOperationException(string.Format("Cannot compare {0} with {1}", this.GetType().FullName , obj.GetType().FullName));
            }

            return version.Version.Equals(obj);
        }
    }
}