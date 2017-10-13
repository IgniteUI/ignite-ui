namespace Infragistics.Olap
{
#if MVC || WINFORMS
    /// <summary>
    /// Provides base interface for serializing requests to XMLA service.
    /// </summary>
    public interface IRemoteRequestSerializer
#else
    internal interface IRemoteRequestSerializer
#endif
    {
        /// <summary>
        /// Serializes the specified request.
        /// </summary>
        /// <param name="request">The request.</param>
        /// <returns>The string of the serialized request.</returns>
        string SerializeRequest(RemoteRequest request);

        /// <summary>
        /// Deserializes the request.
        /// </summary>
        /// <param name="request">The string of the serialized request.</param>
        /// <returns>Deserialized request.</returns>
        RemoteRequest DeserializeRequest(string request);
    }
}
