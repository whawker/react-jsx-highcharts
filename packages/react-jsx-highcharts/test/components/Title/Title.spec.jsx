import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import Highcharts from 'highcharts';
import 'highcharts/modules/accessibility';

import { HighchartsChart, HighchartsProvider } from '../../../src';
import Title from '../../../src/components/Title/Title';
import ContextSpy from '../../ContextSpy';

describe('<Title />', () => {
  let TestTitle;
  let chartRef;

  beforeEach(() => {
    chartRef = {
      current: null
    };

    TestTitle = ({ children, mountTitle = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          {mountTitle && <Title {...props}>{children}</Title>}
          <ContextSpy chartRef={chartRef} />
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('adds a title using the Highcharts', () => {
      render(<TestTitle>My Title</TestTitle>);
      expect(chartRef.current.object.options.title.text).toBe('My Title');
    });

    it('should pass additional props through to Highcharts', () => {
      render(<TestTitle align="right">My Other Title</TestTitle>);
      expect(chartRef.current.object.options.title.text).toBe('My Other Title');
      expect(chartRef.current.object.options.title.align).toBe('right');
    });
  });

  describe('update', () => {
    it('should use the setTitle method when the data changes', () => {
      const wrapper = render(<TestTitle>My Title</TestTitle>);
      wrapper.rerender(
        <TestTitle x={10} y={20}>
          My New Title
        </TestTitle>
      );

      expect(chartRef.current.object.options.title.text).toBe('My New Title');
      expect(chartRef.current.object.options.title.x).toBe(10);
      expect(chartRef.current.object.options.title.y).toBe(20);
    });
  });

  describe('when unmounted', () => {
    it('removes the title by setting the title to null', () => {
      const wrapper = render(<TestTitle>My Title</TestTitle>);
      wrapper.rerender(<TestTitle mountTitle={false}>My Title</TestTitle>);

      expect(chartRef.current.object.options.title.text).toBe(null);
    });
  });
});
