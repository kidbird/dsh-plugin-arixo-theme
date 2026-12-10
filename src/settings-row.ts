import type { Component, PrimitivesLike, ReactLike, TranslateFn } from './runtime';
import type { WidthMode } from './types';
import { WIDTH_MODES } from './width';

export interface WidthRowProps {
  /** Locale lookup bound to this plugin's namespace. */
  t: TranslateFn;
  /** Currently persisted mode. */
  value: WidthMode;
  /** Persist + apply a new mode. */
  onSelect(value: WidthMode): void;
}

const OPTION_LABELS: ReadonlyArray<{ id: WidthMode; key: string }> = [
  { id: 'default', key: 'width.default' },
  { id: 'wide', key: 'width.wide' },
  { id: 'wider', key: 'width.wider' },
];

/**
 * Build the Settings row component.
 *
 * React and the primitives package arrive through the loader's `require`, so
 * the component has to be created from them at plugin start rather than
 * imported at module scope.
 */
export function createWidthRow(React: ReactLike, primitives: PrimitivesLike): Component {
  /* One General Settings row: title + description + a Menu selector,
   * the same shape as the stock composer/enter-behaviour row. */
  const WidthRow = (props: WidthRowProps): unknown => {
    const t = props.t;
    const [open, setOpen] = React.useState(false);
    const [mode, setMode] = React.useState<WidthMode>(props.value);

    const options = OPTION_LABELS.map(option => ({ id: option.id, label: t(option.key) }));
    const selected = options.find(option => option.id === mode) ?? options[0];

    return React.createElement(
      'div',
      { className: 'arixo-set-row' },
      React.createElement(
        'div',
        { className: 'arixo-set-rowText' },
        React.createElement('div', { className: 'arixo-set-title' }, t('width.title')),
        React.createElement('div', { className: 'arixo-set-desc' }, t('width.description')),
      ),
      React.createElement(primitives.Menu, {
        open,
        onClose: () => {
          setOpen(false);
        },
        items: options,
        selectedId: mode,
        onSelect: (id: string) => {
          setOpen(false);
          const next = WIDTH_MODES.find(entry => entry === id);
          if (next === undefined) return;
          setMode(next);
          props.onSelect(next);
        },
        align: 'end',
        portal: true,
        anchor: React.createElement(
          'button',
          {
            type: 'button',
            className: 'arixo-set-selector',
            'aria-haspopup': 'menu',
            'aria-expanded': open,
            onClick: () => {
              setOpen(value => !value);
            },
          },
          selected?.label,
          React.createElement(primitives.IconChevronDownOutlineRegular, {
            className: 'arixo-set-chevron',
          }),
        ),
      }),
    );
  };

  return WidthRow as Component;
}
