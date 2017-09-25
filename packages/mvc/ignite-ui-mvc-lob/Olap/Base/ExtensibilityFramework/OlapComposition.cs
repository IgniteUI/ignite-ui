using System;
using System.Collections.Generic;
using System.Reflection;

namespace Infragistics.Olap
{
    /// <summary>
    /// Class responsible for composition of types and their connections.
    /// The composition should be resolvable, that means that 
    /// the tree of required interfaces should be fulfillable and all the interfaces 
    /// should have unique class for resolving
    /// </summary>
    public class OlapComposition : IOlapComposition
    {
        private readonly Dictionary<Type, List<Type[]>> _parts = new Dictionary<Type, List<Type[]>>();

        /// <summary>
        /// Add a part to composition.
        /// This method is used for building the tree for composing the required object.
        /// The part could specify the type of object for creation or the type of the instance that is expected.
        /// </summary>
        /// <typeparam name="T">The type that will be created or the type of object that is expected.</typeparam>
        /// <param name="interfaceConnectors">List of types used for creating an instance of mainType.
        /// The class of type "T" should have a constructor with the same set of parameters.</param>
        public void AddOlapPart<T>(params Type[] interfaceConnectors) where T : class
        {
            Type objectType = typeof(T);

            if (!objectType.IsClass)
            {
                throw new ArgumentException(OlapResources.GetString(OlapResources.ClassRequiredStringConstant));
            }

            if (interfaceConnectors != null && interfaceConnectors.Length == 0)
            {
                interfaceConnectors = null;
            }

            // Check if mainType has a constructor with the same set of parameters as the array interfaceConnectors
            if (!HasProperConstructor(objectType, interfaceConnectors))
            {
                throw new ArgumentException(OlapResources.GetString(OlapResources.MissingConstructorStringConstant));
            }

            List<Type[]> registeredPartTypes;
            if(!this._parts.TryGetValue(objectType, out registeredPartTypes))
            {
                this._parts.Add(objectType, new List<Type[]> { interfaceConnectors });
            }
            else
            {
                registeredPartTypes.Add(interfaceConnectors);
            }
            
            //this._parts.Add(objectType, interfaceConnectors);
        }

        /// <summary>
        /// Resolves the olap part using passed parameters as building parts.
        /// </summary>
        /// <typeparam name="T">The type of which we want to create an instance</typeparam>
        /// <param name="parameters">An array of objects that will be used of building the required.</param>
        /// <returns>The created object or null if the resolving it's not possible</returns>
        public T ResolveOlapPart<T>(params object[] parameters) where T : class
        {
            return this.ResolveOlapPart(typeof(T), parameters) as T;
        }

        private static bool HasProperConstructor(Type mainType, Type[] interfaceConnectors)
        {
            if (interfaceConnectors == null)
            {
                return true;
            }

            if (mainType.GetConstructor(interfaceConnectors) != null)
            {
                return true;
            }

            while (mainType != null)
            {
                foreach (ConstructorInfo constructor in mainType.GetConstructors())
                {
                    ParameterInfo[] parameters = constructor.GetParameters();
                    if (parameters.Length == interfaceConnectors.Length)
                    {
                        bool match = true;
                        for (int i = 0; i < parameters.Length; i++)
                        {
                            if (!interfaceConnectors[i].IsAssignableFrom(parameters[i].ParameterType))
                            {
                                match = false;
                                continue;
                            }
                        }

                        if (match)
                        {
                            return true;
                        }
                    }
                }

                mainType = mainType.BaseType;
            }

            return false;
        }
        
        private object ResolveOlapPart(Type partType, params object[] parameters)
        {
            // Search for parameter of type partType or implements its interface
            if (parameters != null)
            {
                foreach (object parameter in parameters)
                {
                    if (partType.IsAssignableFrom(parameter.GetType()))
                    {
                        return parameter;
                    }
                }
            }

            foreach (KeyValuePair<Type, List<Type[]>> pair in this._parts)
            {
                if (partType.IsAssignableFrom(pair.Key))
                {
                    List<Type[]> interfaceConnectorsCollection = pair.Value;

                    foreach (Type[] interfaceConnectors in interfaceConnectorsCollection)
                    {
                        if (interfaceConnectors == null)
                        {
                            // Try to create object if some of the types is class
                            if (partType.IsClass)
                            {
                                return Activator.CreateInstance(partType);
                            }

                            // the key should be class
                            return Activator.CreateInstance(pair.Key);
                        }

                        object[] constructorArgs = new object[interfaceConnectors.Length];

                        bool tryNextConnector = false;

                        if (constructorArgs.Length <= parameters.Length)
                        {
                            for (int i = 0; i < interfaceConnectors.Length; i++)
                            {
                                Type interfaceConnector = interfaceConnectors[i];
                                constructorArgs[i] = this.ResolveOlapPart(interfaceConnector, parameters);
                                if (constructorArgs[i] == null)
                                {
                                    tryNextConnector = true;
                                    break;
                                }
                            }

                            if (!tryNextConnector)
                            {
                                return Activator.CreateInstance(pair.Key, constructorArgs);
                            }
                        }
                    }
                }
            }

            return null;
        }
    }
}
