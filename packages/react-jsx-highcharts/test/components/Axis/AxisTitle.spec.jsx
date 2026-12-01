import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '@testing-library/react';
import Highcharts from 'highcharts';
import 'highcharts/modules/accessibility';

import { HighchartsChart, HighchartsProvider } from '../../../src';
import Axis from '../../../src/components/Axis';
import ContextSpy from '../../ContextSpy';

import AxisTitle from '../../../src/components/Axis/AxisTitle';

describe('<Axis.Title />', () => {
  let TestAxisTitle;
  let axisRef;
  beforeEach(() => {
    axisRef = {
      current: null
    };

    TestAxisTitle = ({ children, mountTitle = true, ...props }) => (
      <HighchartsProvider Highcharts={Highcharts}>
        <HighchartsChart>
          <Axis id="myAxis" type="yAxis">
            {mountTitle && <AxisTitle {...props}>{children}</AxisTitle>}
            <ContextSpy axisRef={axisRef} />
          </Axis>
        </HighchartsChart>
      </HighchartsProvider>
    );
  });

  describe('when mounted', () => {
    it('sets the correct axis title', () => {
      render(<TestAxisTitle>My Axis Title</TestAxisTitle>);
      expect(axisRef.current.object.options.title.text).toBe('My Axis Title');
    });

    it('should pass additional props too', () => {
      render(<TestAxisTitle align="high">My Axis Title</TestAxisTitle>);
      expect(axisRef.current.object.options.title.text).toBe('My Axis Title');
      expect(axisRef.current.object.options.title.align).toBe('high');
    });
  });

  describe('update', () => {
    it('should setTitle the correct axis title if the component props change', () => {
      const wrapper = render(<TestAxisTitle>My Axis Title</TestAxisTitle>);

      wrapper.rerender(
        <TestAxisTitle axisId="myAxis" dimension="x">
          New Title
        </TestAxisTitle>
      );

      expect(axisRef.current.object.options.title.text).toBe('New Title');
    });
  });

  describe('when unmounted', () => {
    it('removes the correct axis title (if the axis still exists)', () => {
      const wrapper = render(<TestAxisTitle>My Axis Title</TestAxisTitle>);
      wrapper.rerender(
        <TestAxisTitle mountTitle={false}>My Axis Title</TestAxisTitle>
      );

      expect(axisRef.current.object.options.title.text).toBe(null);
    });
  });
});
