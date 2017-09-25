using System;

namespace Infragistics.Olap
{
    /// <summary>
    /// Represents a composition of types and their connections.
    /// </summary>
    public interface IOlapComposition
    {
        #region Methods

        /// <summary>
        /// Add a part to composition.
        /// This method is used for building the tree for composing the required object.
        /// The part could specify the type of object for creation or the type of the instance that is expected.
        /// </summary>
        /// <typeparam name="T">The type that will be created or the type of object that is expected.</typeparam>
        /// <param name="interfaceConnectors">List of types used for creating an instance of mainType.
        /// The class of type "T" should have a constructor with the same set of parameters.</param>
        void AddOlapPart<T>(params Type[] interfaceConnectors) where T : class;

        /// <summary>
        /// Resolves the olap part using passed parameters as building parts.
        /// </summary>
        /// <typeparam name="T">The type of which we want to create an instance</typeparam>
        /// <param name="parameters">An array of objects that will be used of building the required.</param>
        /// <returns>The created object or null if the resolving it's not possible</returns>
        T ResolveOlapPart<T>(params object[] parameters) where T : class;

        #endregion // Methods
    }
}
