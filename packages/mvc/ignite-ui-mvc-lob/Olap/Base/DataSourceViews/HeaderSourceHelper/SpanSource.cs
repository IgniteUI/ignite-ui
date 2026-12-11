namespace Infragistics.Olap.Core
{
    internal class SpanSource
    {
        public SpanSource()
        {
            this._spanValue = 1;
        }

        public SpanSource Parent { get; set; }

        private int _spanValue;
        public int SpanValue
        {
            get { return this._spanValue; }
            set
            {
                if (this._spanValue != value)
                {
                    int diff = value - this._spanValue;
                    if (this.Parent != null)
                    {
                        this.Parent.SpanValue = this.Parent.SpanValue + diff;
                    }

                    this._spanValue = value;
                }
            }
        }

        private bool _hasChildren;
        public void IncreaseSpanForChildren()
        {
            if (!this._hasChildren)
            {
                this._hasChildren = true;
                this.SpanValue = this.SpanValue + 1;
            }
        }
    }
}
