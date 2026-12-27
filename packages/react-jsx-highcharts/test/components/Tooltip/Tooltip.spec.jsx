import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Tooltip } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Tooltip />', () => {
  let chartRef;
  let ProvidedTooltip;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedTooltip = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Tooltip {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('enables the tooltip', () => {
      render(<ProvidedTooltip />);

      expect(chartRef.current.object.options.tooltip).toEqual(
        expect.objectContaining({
          enabled: true
        })
      );
    });

    it('updates the chart with the passed props', () => {
      render(<ProvidedTooltip backgroundColor="red" shadow={false} />);

      expect(chartRef.current.object.options.tooltip).toEqual(
        expect.objectContaining({
          enabled: true,
          backgroundColor: 'red',
          shadow: false
        })
      );
    });
  });

  describe('update', () => {
    it('should apply changed props when they change', () => {
      const wrapper = render(<ProvidedTooltip selected={0} />);

      wrapper.rerender(<ProvidedTooltip selected={0} padding={2} />);

      expect(chartRef.current.object.options.tooltip).toEqual(
        expect.objectContaining({
          selected: 0,
          padding: 2,
          enabled: true
        })
      );
    });
  });

  describe('when unmounted', () => {
    it('should disable the Tooltip', () => {
      const wrapper = render(<ProvidedTooltip />);

      wrapper.rerender(<ProvidedTooltip mounted={false} />);

      expect(chartRef.current.object.options.tooltip).toEqual(
        expect.objectContaining({
          enabled: false
        })
      );
    });
  });
});
