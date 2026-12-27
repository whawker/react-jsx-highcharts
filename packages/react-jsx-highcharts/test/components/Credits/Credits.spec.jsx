import { describe, it, expect, beforeEach } from 'vitest';
import Highcharts from 'highcharts';
import { render } from '@testing-library/react';

import { HighchartsProvider, HighchartsChart, Credits } from '../../../src';

import ContextSpy from '../../ContextSpy';

describe('<Credits />', () => {
  let chartRef;
  let ProvidedCredits;

  beforeEach(() => {
    chartRef = { current: null };

    ProvidedCredits = ({ mounted = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <ContextSpy chartRef={chartRef} />
          {mounted && <Credits {...props} />}
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('sets the credits', () => {
      render(<ProvidedCredits>github.com</ProvidedCredits>);

      expect(chartRef.current.object.options.credits).toEqual(
        expect.objectContaining({
          enabled: true,
          text: 'github.com'
        })
      );
    });

    it('sets the credits with the passed props', () => {
      render(
        <ProvidedCredits href="https://www.github.com">
          github.com
        </ProvidedCredits>
      );

      expect(chartRef.current.object.options.credits).toEqual(
        expect.objectContaining({
          enabled: true,
          href: 'https://www.github.com',
          text: 'github.com'
        })
      );
    });
  });

  it('should apply changed props when they change', () => {
    const wrapper = render(
      <ProvidedCredits href="https://www.github.com">
        github.com
      </ProvidedCredits>
    );

    wrapper.rerender(
      <ProvidedCredits href="https://www.github.com/whawker">
        github.com
      </ProvidedCredits>
    );

    expect(chartRef.current.object.options.credits).toEqual(
      expect.objectContaining({
        href: 'https://www.github.com/whawker',
        text: 'github.com'
      })
    );
  });

  describe('when unmounted', () => {
    it('should disable the Credits', () => {
      const wrapper = render(<ProvidedCredits>github.com</ProvidedCredits>);
      wrapper.rerender(
        <ProvidedCredits mounted={false}>github.com</ProvidedCredits>
      );

      expect(chartRef.current.object.options.credits).toEqual(
        expect.objectContaining({
          enabled: false
        })
      );
    });
  });
});
