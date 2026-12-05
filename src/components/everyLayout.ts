import * as EveryLayout from '@roeybiran/every-layout-styled-components';
import type { ComponentProps } from 'react';
import styled from 'styled-components';

// @roeybiran/every-layout-styled-components sets its defaults (Stack's space,
// Center's max, Grid's min…) through `defaultProps`, which React 19 no longer
// applies to these components. Without them the generated CSS is invalid, so
// supply the defaults through `attrs` instead.
function withDefaults<C extends React.ComponentType<any>>(Component: C) {
  const defaults: Record<string, unknown> =
    (Component as { defaultProps?: Record<string, unknown> }).defaultProps ?? {};
  const fillDefaults = (props: object) => {
    const filled: Record<string, unknown> = {};
    for (const [key, value] of Object.entries(defaults)) {
      if ((props as Record<string, unknown>)[key] === undefined) {
        filled[key] = value;
      }
    }
    return filled;
  };
  return (styled(Component) as any).attrs(fillDefaults)`` as React.FC<
    ComponentProps<C>
  >;
}

export const Center = withDefaults(EveryLayout.Center);
export const Cover = withDefaults(EveryLayout.Cover);
export const Grid = withDefaults(EveryLayout.Grid);
export const Stack = withDefaults(EveryLayout.Stack);
export const Reel = EveryLayout.Reel;
