using System.Collections.Generic;

namespace Infragistics.Olap.Core
{
    internal class LevelSpanManager
    {
        private IDictionary<int, SpanSource>[] _spanSourceTable;
        public LevelSpanManager(int positionSize)
        {
            this.PositionSize = positionSize;
            this._spanSourceTable = new IDictionary<int, SpanSource>[positionSize];
        }

        public int PositionSize { get; private set; }

        public SpanSource GetSpanSource(int positionItemIndex, int positionItemDepth)
        {
            IDictionary<int, SpanSource> positionIndexSpanSources = this._spanSourceTable[positionItemIndex];
            if (positionIndexSpanSources == null)
            {
                positionIndexSpanSources = new Dictionary<int, SpanSource>();
                this._spanSourceTable[positionItemIndex] = positionIndexSpanSources;
            }

            SpanSource positionSpanSource;
            if (!positionIndexSpanSources.TryGetValue(positionItemDepth, out positionSpanSource))
            {
                positionSpanSource = new SpanSource();

                if (positionItemDepth > 0)
                {
                    SpanSource parentSpanSource;
                    if (positionIndexSpanSources.TryGetValue(positionItemDepth - 1, out parentSpanSource))
                    {
                        positionSpanSource.Parent = parentSpanSource;
                        parentSpanSource.IncreaseSpanForChildren();
                    }
                }

                positionIndexSpanSources.Add(positionItemDepth, positionSpanSource);
            }

            return positionSpanSource;
        }
    }
}
