import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Legend } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Legend />', () => {
  let chartRef;
  let ProvidedLegend;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedLegend = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Legend {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('enables the legend', () => {
      render(<ProvidedLegend />);

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          enabled: true
        })
      );
    });

    it('sets the legend with the passed props', () => {
      render(<ProvidedLegend align="left" y={20} />);

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          enabled: true,
          align: 'left',
          y: 20
        })
      );
    });
  });

  describe('update', () => {
    it('should apply changed props when they change', () => {
      const wrapper = render(<ProvidedLegend />);

      wrapper.rerender(<ProvidedLegend backgroundColor="red" />);

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          enabled: true,
          backgroundColor: 'red'
        })
      );
    });
  });

  describe('when unmounted', () => {
    it('should disable the Legend', () => {
      const wrapper = render(<ProvidedLegend />);

      wrapper.rerender(<ProvidedLegend mounted={false} />);

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          enabled: false
        })
      );
    });
  });
});
