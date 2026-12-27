import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Legend } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Legend.Title />', () => {
  let chartRef;
  let ProvidedLegendTitle;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedLegendTitle = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Legend.Title {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('sets the legend title', () => {
      render(<ProvidedLegendTitle>My Legend Title</ProvidedLegendTitle>);

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          title: expect.objectContaining({
            text: 'My Legend Title'
          })
        })
      );
    });

    it('sets the legend title with the passed props', () => {
      render(
        <ProvidedLegendTitle style={{ color: 'red' }}>
          My Legend Title
        </ProvidedLegendTitle>
      );

      const { legend } = chartRef.current.object.options;

      expect(legend.title.text).toBe('My Legend Title');
      // Highcharts merges default legend title styles into the passed style
      expect(legend.title.style.color).toBe('red');
    });
  });

  describe('update', () => {
    it('should apply changed props when they change', () => {
      const wrapper = render(
        <ProvidedLegendTitle>My Legend Title</ProvidedLegendTitle>
      );

      wrapper.rerender(
        <ProvidedLegendTitle>My New Legend Title</ProvidedLegendTitle>
      );

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          title: expect.objectContaining({
            text: 'My New Legend Title'
          })
        })
      );
    });
  });

  describe('when unmounted', () => {
    it('should remove the legend title', () => {
      const wrapper = render(
        <ProvidedLegendTitle>My Legend Title</ProvidedLegendTitle>
      );

      wrapper.rerender(
        <ProvidedLegendTitle mounted={false}>
          My Legend Title
        </ProvidedLegendTitle>
      );

      expect(chartRef.current.object.options.legend).toEqual(
        expect.objectContaining({
          title: expect.objectContaining({
            text: null
          })
        })
      );
    });
  });
});
