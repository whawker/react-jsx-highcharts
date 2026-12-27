import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Subtitle } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Subtitle />', () => {
  let chartRef;
  let ProvidedSubtitle;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedSubtitle = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Subtitle {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('sets the subtitle', () => {
      render(<ProvidedSubtitle>My Subtitle</ProvidedSubtitle>);

      expect(chartRef.current.object.options.subtitle).toEqual(
        expect.objectContaining({
          text: 'My Subtitle'
        })
      );
    });

    it('sets the subtitle with the passed props', () => {
      render(
        <ProvidedSubtitle align="right">My Other Subtitle</ProvidedSubtitle>
      );

      expect(chartRef.current.object.options.subtitle).toEqual(
        expect.objectContaining({
          text: 'My Other Subtitle',
          align: 'right'
        })
      );
    });
  });

  it('should apply changed props when they change', () => {
    const wrapper = render(<ProvidedSubtitle>My Subtitle</ProvidedSubtitle>);

    wrapper.rerender(
      <ProvidedSubtitle x={10} y={20}>
        My New Subtitle
      </ProvidedSubtitle>
    );

    expect(chartRef.current.object.options.subtitle).toEqual(
      expect.objectContaining({
        x: 10,
        y: 20,
        text: 'My New Subtitle'
      })
    );
  });

  describe('when unmounted', () => {
    it('should remove the subtitle', () => {
      const wrapper = render(<ProvidedSubtitle>My Subtitle</ProvidedSubtitle>);

      wrapper.rerender(
        <ProvidedSubtitle mounted={false}>My Subtitle</ProvidedSubtitle>
      );

      expect(chartRef.current.object.options.subtitle).toEqual(
        expect.objectContaining({
          text: null
        })
      );
    });
  });
});
