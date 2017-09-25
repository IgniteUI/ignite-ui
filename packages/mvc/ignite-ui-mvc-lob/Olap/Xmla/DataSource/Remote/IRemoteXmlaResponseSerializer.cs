namespace Infragistics.Olap
{
#if MVC || WINFORMS
    /// <summary>
    /// Provides base interface for serializing response from XMLA service.
    /// </summary>
    public interface IRemoteResponseSerializer
#else
    internal interface IRemoteResponseSerializer
#endif
    {
        /// <summary>
        /// Serializes the specified response.
        /// </summary>
        /// <param name="response">The response.</param>
        /// <param name="type">The request type.</param>
        /// <returns>
        /// The string of the serialized response.
        /// </returns>
        string SerializeResponse(object response, RemoteRequestType type);

        /// <summary>
        /// Deserializes the response.
        /// </summary>
        /// <param name="response">The string of the serialized response.</param>
        /// <param name="type">The request type.</param>
        /// <returns>
        /// Deserialized response.
        /// </returns>
        object DeserializeResponse(string response, RemoteRequestType type);
    }
}
