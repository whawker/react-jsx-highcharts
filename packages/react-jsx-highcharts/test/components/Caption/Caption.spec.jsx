import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Caption } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Caption />', () => {
  let chartRef;
  let ProvidedCaption;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedCaption = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Caption {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('sets the caption', () => {
      render(<ProvidedCaption>My Caption</ProvidedCaption>);

      expect(chartRef.current.object.options.caption).toEqual(
        expect.objectContaining({
          text: 'My Caption'
        })
      );
    });

    it('sets the caption with the passed props', () => {
      render(<ProvidedCaption align="right">My Other Caption</ProvidedCaption>);

      expect(chartRef.current.object.options.caption).toEqual(
        expect.objectContaining({
          text: 'My Other Caption',
          align: 'right'
        })
      );
    });
  });

  describe('update', () => {
    it('should apply changed props when they change', () => {
      const wrapper = render(<ProvidedCaption>My Caption</ProvidedCaption>);

      wrapper.rerender(
        <ProvidedCaption x={10} y={20}>
          My New Caption
        </ProvidedCaption>
      );

      expect(chartRef.current.object.options.caption).toEqual(
        expect.objectContaining({
          x: 10,
          y: 20,
          text: 'My New Caption'
        })
      );
    });
  });

  describe('when unmounted', () => {
    it('should remove the caption', () => {
      const wrapper = render(<ProvidedCaption>My Caption</ProvidedCaption>);

      wrapper.rerender(
        <ProvidedCaption mounted={false}>My Caption</ProvidedCaption>
      );

      expect(chartRef.current.object.options.caption).toEqual(
        expect.objectContaining({
          text: null
        })
      );
    });
  });
});
