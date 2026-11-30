import { useEffect, useRef, memo } from 'react';
import { getNonEventHandlerProps } from '../../utils/events.ts';
import useModifiedProps from '../UseModifiedProps/index.ts';
import useChart from '../UseChart/index.ts';
import useManualEventHandlers from '../UseManualEventHandlers/index.ts';

import type { ChartOptions, ChartEventsOptions } from 'highcharts';
import type { ChartContextValue } from '../UseChart/index.ts';
import type { EventsToHandlerProps } from '../../utils/events.ts';

export type ChartProps = {} & EventsToHandlerProps<ChartEventsOptions> &
  Partial<ChartOptions>;

const Chart = memo(
  ({ type = 'line', width, height, ...restProps }: ChartProps) => {
    const chart = useChart();
    const mountedRef = useRef(false);

    const modifiedProps = useModifiedProps({ type, ...restProps });

    useEffect(() => {
      if (!(width === undefined && height === undefined)) {
        // @ts-expect-error chart.setSize does not accept string
        chart.setSize(width, height);
      }
    }, [width, height]);

    useEffect(() => {
      if (modifiedProps !== false && mountedRef.current) {
        const notEventProps = getNonEventHandlerProps(modifiedProps);
        if (Object.getOwnPropertyNames(notEventProps).length > 0) {
          updateChart(modifiedProps, chart);
        }
      }
    });

    useEffect(() => {
      const notEventProps = getNonEventHandlerProps({ type, ...restProps });

      updateChart(notEventProps, chart);
      mountedRef.current = true;
    }, []);

    useManualEventHandlers(restProps, chart.object);

    return null;
  }
);

const updateChart = (
  config: Partial<ChartOptions>,
  chart: ChartContextValue
) => {
  chart.update({ chart: config }, false);
  chart.needsRedraw();
};

Chart.displayName = 'Chart';

export default Chart;
