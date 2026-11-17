using System;
using System.Collections.Generic;
using System.ComponentModel;
using System.Reflection;
using System.Reflection.Emit;

namespace Infragistics.Olap
{
    #region DynamicCustomAttributeBuilder
    /// <summary>
    /// Provides way for creation of <see cref="CustomAttributeBuilder"/> for dynamic types at run time.
    /// </summary>
    public class DynamicCustomAttributeBuilder
    {
        /// <summary>
        /// Initializes a new instance of the <see cref="DynamicCustomAttributeBuilder"/> class.
        /// </summary>
        public DynamicCustomAttributeBuilder(Type attributeType)
        {
            this.AttributeType = attributeType;
        }

        /// <summary>
        /// Gets the <see cref="Type"/> of the attribute that this <see cref="DynamicCustomAttributeBuilder"/> creates.
        /// </summary>
        public Type AttributeType
        {
            get; private set;
        }

        private Type[] _constructorParametersTypes;

        /// <summary>
        /// Gets or sets the types of parameters used when the attribute is created.
        /// </summary>
        public Type[] ConstructorParametersTypes
        {
            get
            {
                if (this._constructorParametersTypes == null)
                {
                    this._constructorParametersTypes = Type.EmptyTypes;
                }

                return this._constructorParametersTypes;
            }

            set
            {
                this._constructorParametersTypes = value;
            }
        }

        private object[] _constructorParameters;

        /// <summary>
        /// Gets or sets the parameters used when the attribute is created.
        /// </summary>
        public object[] ConstructorParameters
        {
            get
            {
                if (this._constructorParameters == null)
                {
                    this._constructorParameters = new object[0];
                }

                return this._constructorParameters;
            }

            set
            {
                this._constructorParameters = value;
            }
        }

        /// <summary>
        /// Gets or sets the names of the named properties that are set for this attribute.
        /// </summary>
        public string[] NamedProperties
        {
            get; set;
        }

        /// <summary>
        /// Gets or sets the values for the named properties that are set for this attribute.
        /// </summary>
        public object[] NamedPropertiesValues
        {
            get; set;
        }

        /// <summary>
        /// Creates the instance of <see cref="CustomAttributeBuilder"/>.
        /// </summary>
        /// <returns>The instance of <see cref="CustomAttributeBuilder"/> that this <see cref="CustomAttributeBuilder"/> represents.</returns>
        public CustomAttributeBuilder Build()
        {
            CustomAttributeBuilder attributeBuilder = null;
            if (this.NamedProperties != null && this.NamedProperties.Length > 0 &&
                this.NamedPropertiesValues != null && this.NamedPropertiesValues.Length > 0)
            {
                PropertyInfo[] propertiesInfo = new PropertyInfo[this.NamedProperties.Length];
                for (int i = 0; i < this.NamedProperties.Length; i++)
                {
                    string propertyName = this.NamedProperties[i];
                    propertiesInfo[i] = this.AttributeType.GetProperty(propertyName);
                }

                attributeBuilder = new CustomAttributeBuilder(
                    this.AttributeType.GetConstructor(this.ConstructorParametersTypes),
                    this.ConstructorParameters, propertiesInfo, this.NamedPropertiesValues);
            }
            else
            {
                attributeBuilder = new CustomAttributeBuilder(
                    this.AttributeType.GetConstructor(this.ConstructorParametersTypes),
                    this.ConstructorParameters);
            }

            return attributeBuilder;
        }
    }

    #endregion // DynamicCustomAttributeBuilder

    #region DynamicTypePropertyInfo

    /// <summary>
    /// Contains information about property created for dynamic types at run time.
    /// </summary>
    public class DynamicTypePropertyInfo
    {
        #region Members

        private List<DynamicCustomAttributeBuilder> _customAttributeBulders;
        private bool _hasSetter = true;

        #endregion // Members

        #region Properties

        #region DynamicCustomAttributeBuilders
        /// <summary>
        /// Gets list of <see cref="DynamicCustomAttributeBuilder"/> used for creation of custom attributes 
        /// assigned to the property described by this <see cref="DynamicTypePropertyInfo"/>.
        /// </summary>
        public List<DynamicCustomAttributeBuilder> DynamicCustomAttributeBuilders
        {
            get
            {
                if (this._customAttributeBulders == null)
                {
                    this._customAttributeBulders = new List<DynamicCustomAttributeBuilder>();
                }

                return this._customAttributeBulders;
            }
        }

        #endregion // DynamicCustomAttributeBuilders

        #region PropertyType
        /// <summary>
        /// Gets or sets the <see cref="Type"/> of the property.
        /// </summary>
        public Type PropertyType
        {
            get;
            set;
        }

        #endregion // PropertyType

        #region PropertyName
        /// <summary>
        /// Gets or sets the name of the property.
        /// </summary>
        public string PropertyName
        {
            get;
            set;
        }

        #endregion // PropertyName

        #region HasSetter
        /// <summary>
        /// Gets or sets whether setter method is generated for property.
        /// </summary>
        public bool HasSetter
        {
            get
            {
                return this._hasSetter;
            }
            set
            {
                this._hasSetter = value;
            }
        }

        #endregion // HasSetter

        #region FieldName
        /// <summary>
        /// Get the name of the field that this property wraps.
        /// </summary>
        public string FieldName
        {
            get
            {
                return this.ResolveFieldName();
            }
        }

        #endregion // FieldName

        #endregion // Properties

        #region Methods

        private string ResolveFieldName()
        {
            string fieldName = string.Format("_{0}{1}", this.PropertyName.ToLower()[0], this.PropertyName.Substring(1));
            return fieldName;
        }

        #endregion // Methods
    }

    #endregion // DynamicTypePropertyInfo

    /// <summary>
    /// Provides a way for creation of <see cref="TypeBuilder"/> used for generation of dynamic types at run time.
    /// </summary>
    public class DynamicTypeBuilder
    {
        #region Members

        private bool _initialized;
        private TypeAttributes _attributes = TypeAttributes.Public | TypeAttributes.Class;

        #endregion // Members

        #region Properties

        /// <summary>
        /// Gets or sets the name of the dynamic assembly.
        /// </summary>
        public string DynamicAssemblyName
        {
            get;
            set;
        }

        /// <summary>
        /// Gets or sets the name of the dynamic type.
        /// </summary>
        public string DynamicTypeName
        {
            get;
            set;
        }

        /// <summary>
        /// The attributes for this dynamic type.
        /// </summary>
        public TypeAttributes Attributes
        {
            get
            {
                return this._attributes;
            }
            set
            {
                this._attributes = value;
            }
        }

        /// <summary>
        /// Gets instance of <see cref="AssemblyName"/> created for this dynamic type.
        /// </summary>
        public AssemblyName AssemblyName
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets instance of <see cref="AssemblyBuilder"/> created for this dynamic type.
        /// </summary>
        public AssemblyBuilder AssemblyBuilder
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets instance of <see cref="ModuleBuilder"/> created for this dynamic type.
        /// </summary>
        public ModuleBuilder ModuleBuilder
        {
            get;
            private set;
        }

        /// <summary>
        /// Gets instance of <see cref="TypeBuilder"/> created for this dynamic type.
        /// </summary>
        public TypeBuilder TypeBuilder
        {
            get;
            private set;
        }

        #endregion // Properties

        #region Methods

        #region Private Methods

        private void Initialize()
        {
            if (!this._initialized)
            {
                this.AssemblyName = new AssemblyName(this.DynamicAssemblyName);
                this.AssemblyBuilder = AppDomain.CurrentDomain.DefineDynamicAssembly(this.AssemblyName, AssemblyBuilderAccess.Run);
                this.ModuleBuilder = this.AssemblyBuilder.DefineDynamicModule(this.AssemblyName.Name);
                this.TypeBuilder = this.ModuleBuilder.DefineType(this.DynamicTypeName, this.Attributes);

                this._initialized = true;
            }
        }

        #endregion // Private Methods

        #region Public Methods

        /// <summary>
        /// Generates dynamic type at run time.
        /// </summary>
        /// <param name="properties">List of <see cref="DynamicTypePropertyInfo"/> for each property that the dynamic type exposes.</param>
        /// <returns>The type created at run time.</returns>
        public Type GenerateType(IList<DynamicTypePropertyInfo> properties)
        {
            this.Initialize();

            MethodAttributes getSetAttr = MethodAttributes.Public | MethodAttributes.SpecialName | MethodAttributes.HideBySig;
            ILGenerator propertyGetIL;
            ILGenerator propertySetIL;

            foreach (DynamicTypePropertyInfo propertyInfo in properties)
            {
                // Add a private field of type object.
                FieldBuilder propertyField = this.TypeBuilder.DefineField(propertyInfo.FieldName, propertyInfo.PropertyType, FieldAttributes.Private);

                // Define a property that gets and sets the private field.
                PropertyBuilder property =
                    this.TypeBuilder.DefineProperty(propertyInfo.PropertyName, PropertyAttributes.HasDefault, propertyInfo.PropertyType, null);

                // Define the "get" accessor method. The method has no arguments. (Note that null could be used instead of Types.EmptyTypes)
                MethodBuilder propertyGetAccessor =
                    this.TypeBuilder.DefineMethod("get_" + propertyInfo.PropertyName, getSetAttr, propertyInfo.PropertyType, Type.EmptyTypes);

                propertyGetIL = propertyGetAccessor.GetILGenerator();
                // For an instance property, argument zero is the instance. Load the 
                // instance, then load the private field and return, leaving the
                // field value on the stack.
                propertyGetIL.Emit(OpCodes.Ldarg_0);
                propertyGetIL.Emit(OpCodes.Ldfld, propertyField);
                propertyGetIL.Emit(OpCodes.Ret);

                // Last, map the "get" and "set" accessor methods to the 
                // PropertyBuilder. The property is now complete. 
                property.SetGetMethod(propertyGetAccessor);

                if (propertyInfo.HasSetter)
                {
                    // Define the "set" accessor method, which has no return
                    // type and takes one argument of type of the property type.
                    MethodBuilder propertySetAccessor = this.TypeBuilder.DefineMethod("set_" + propertyInfo.PropertyName, getSetAttr, null, new[] { propertyInfo.PropertyType });

                    propertySetIL = propertySetAccessor.GetILGenerator();
                    //// Load the instance and then the object argument, then store the
                    //// argument in the field.
                    propertySetIL.Emit(OpCodes.Ldarg_0);
                    propertySetIL.Emit(OpCodes.Ldarg_1);
                    propertySetIL.Emit(OpCodes.Stfld, propertyField);
                    propertySetIL.Emit(OpCodes.Ret);

                    property.SetSetMethod(propertySetAccessor);
                }

                foreach (DynamicCustomAttributeBuilder dynamicAttributeBuilder in propertyInfo.DynamicCustomAttributeBuilders)
                {
                    CustomAttributeBuilder attributeBuilder = dynamicAttributeBuilder.Build();
                    property.SetCustomAttribute(attributeBuilder);
                }
            }

            return this.TypeBuilder.CreateType();
        }

        #endregion // Public Methods

        #endregion // Methods
    }
}
