using System;
using System.Collections.Generic;

namespace Infragistics.Olap
{
    /// <summary>
    /// Inversion of Control container responsible for registering compositions and resolving objects
    /// </summary>
    /// <typeparam name="T">The type for which the container will be responsible</typeparam>
    public class OlapContainer<T> where T : class
    {
        #region Private Constants

        private const string ParametersPropertyName = "parameters";

        #endregion

        #region Members

        private readonly Dictionary<Type, IOlapComposition> _olapCompositions = new Dictionary<Type, IOlapComposition>();
        private static OlapContainer<T> _instance;

        #endregion // Members

        #region Properties

        #region Instance

        /// <summary>
        /// Gets the instance of required type. The instance is created on the first call.
        /// </summary>
        /// <value>The instance.</value>
        public static OlapContainer<T> Instance
        {
            get
            {
                if (_instance == null)
                {
                    _instance = new OlapContainer<T>();
                }

                return _instance;
            }
        }

        #endregion // Instance

        #endregion // Properties

        #region Methods

        #region Register

        /// <summary>
        /// Registers the specified type as a key for current type
        /// </summary>
        /// <param name="type">An unique type on which the composition will be registered.</param>
        /// <param name="composition">The composition responsible for creating the required object.</param>
        public void Register(Type type, IOlapComposition composition)
        {
            this._olapCompositions.Add(type, composition);
        }

        #endregion // Register

        #region IsRegistered

        /// <summary>
        /// Determines whether the specified type is registered.
        /// </summary>
        /// <param name="type">The type to locate in registered types.</param>
        /// <returns>
        ///     <c>true</c> if the specified type is registered; otherwise, <c>false</c>.
        /// </returns>
        public bool IsRegistered(Type type)
        {
            return this._olapCompositions.ContainsKey(type);
        }

        #endregion // IsRegistered

        #region Resolve

        /// <summary>
        /// Resolves the required type based on specified parameters.
        /// </summary>
        /// <param name="parameters">The parameters required for resolving the type.
        /// The first parameter should be used as key for finding the composition</param>
        /// <returns>The object that is resolved.</returns>
        public T Resolve(params object[] parameters)
        {
            if (parameters != null && parameters.Length > 0)
            {
                Type keyType = parameters[0].GetType();
                if (this._olapCompositions.ContainsKey(keyType))
                {
                    IOlapComposition olapComposition = this._olapCompositions[keyType];

                    T resolvedObject = olapComposition.ResolveOlapPart<T>(parameters);

                    if (resolvedObject != null)
                    {
                        return resolvedObject;
                    }
                }
            }

            throw new ArgumentOutOfRangeException(ParametersPropertyName, OlapResources.GetString(OlapResources.NotSupportedObjectTypeStringConstant));
        }

        #endregion // Resolve

        #endregion // Methods
    }
}
