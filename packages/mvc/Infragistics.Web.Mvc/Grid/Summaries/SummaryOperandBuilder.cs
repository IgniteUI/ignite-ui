#region usings
using System;
using System.Collections.Generic;
using System.Linq;
using System.Collections;
using System.Web;
#endregion //usings

namespace Infragistics.Web.Mvc
{
    #region SummaryOperandBuilder
    /// <summary>
    /// helper class to allow usage of Lambda expressions in order to build the summary operands collection in the MVC View
    /// </summary>
    /// <typeparam name="T"></typeparam>
    public class SummaryOperandBuilder<T> : ICollection<SummaryOperand> where T : class
    {
        #region Members
        /// <summary>
        /// list of column summary operands
        /// </summary>
        private List<SummaryOperand> operands = new List<SummaryOperand>();
        #endregion

        #region Settings
        /// <summary>
        /// list of custom column settings
        /// </summary>
        public List<SummaryOperand> Operands
        {
            get
            {
                return this.operands;
            }
        }
        #endregion // Settings

        #region  Chained Methods
        /// <summary>
        /// returns an object of SummaryOperandWrapper which can be chained
        /// </summary>
        /// <returns></returns>
        public SummaryOperandWrapper SummaryOperand()
        {
            var summaryOperandWrapper = new SummaryOperandWrapper();
            this.operands.Add(summaryOperandWrapper.Operand);
            return summaryOperandWrapper;
        }
        #endregion

        #region overrides
        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        public IEnumerator<SummaryOperand> GetEnumerator()
        {
            return this.operands.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <returns></returns>
        IEnumerator IEnumerable.GetEnumerator()
        {
            return this.operands.GetEnumerator();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        void ICollection<SummaryOperand>.Add(SummaryOperand s)
        {
            this.operands.Add(s);
        }

        /// <summary>
        /// 
        /// </summary>
        void ICollection<SummaryOperand>.Clear()
        {
            this.operands.Clear();
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SummaryOperand>.Remove(SummaryOperand s)
        {
            return this.operands.Remove(s);
        }

        /// <summary>
        /// 
        /// </summary>
        bool ICollection<SummaryOperand>.IsReadOnly
        {
            get
            {

                return false;

            }
        }

        /// <summary>
        /// 
        /// </summary>
        int ICollection<SummaryOperand>.Count
        {
            get
            {
                return this.operands.Count;
            }
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="s"></param>
        /// <returns></returns>
        bool ICollection<SummaryOperand>.Contains(SummaryOperand s)
        {
            return this.operands.Contains(s);
        }

        /// <summary>
        /// 
        /// </summary>
        /// <param name="array"></param>
        /// <param name="arrayIndex"></param>
        void ICollection<SummaryOperand>.CopyTo(SummaryOperand[] array, int arrayIndex)
        {
            this.operands.CopyTo(array, arrayIndex);
        }
        #endregion //overrides
    }
    #endregion //SummaryOperandBuilder
}