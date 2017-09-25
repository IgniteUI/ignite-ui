using Infragistics.Olap.Core.Data;
using System.Web.Script.Serialization;
using System.Collections.Generic;
namespace Infragistics.Olap
{
    internal class TupleJsonTypeSeriazlier : JsonTypeSeriazlierBase<Tuple>
    {
        private TupleJsonTypeSeriazlier()
        {
        }

        private static TupleJsonTypeSeriazlier _instance = new TupleJsonTypeSeriazlier();
        public static TupleJsonTypeSeriazlier Instance { get { return _instance; } }

        public override Tuple FromJsonObject(object o)
        {
            IList<AxisMember> members =
                    ArrayJsonSerializer.Instance.FromJsonArray(
                        (object[])JsonSerializerUtils.GetObjectProperty(o, "m"),
                        AxisMemberJsonTypeSeriazlier.Instance);

            Tuple tuple = new Tuple(members);
#if MVC
            //WORKAROUND: the translator does not parse the precompilation symbols 
            //it just looks for known combinations and treats everything else as false
#else
            foreach (AxisMember axisMember in members)
            {
                axisMember.Position = tuple;
            }
#endif
            return tuple;
        }

        public override object ToJsonObject(Tuple o)
        {
            object[] members = 
                ArrayJsonSerializer.Instance.ToJsonArray(o.Members, AxisMemberJsonTypeSeriazlier.Instance);

            object jsonObj = JsonSerializerUtils.CreateObject();
            JsonSerializerUtils.SetObjectProperty(jsonObj, "m", members);
            return jsonObj;
        }
    }
}
