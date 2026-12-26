import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import { Button, Icon } from "@xso/ui";

const colorOptions = [
  { value: 'primary', label: 'Primary' },
  { value: 'accent', label: 'Accent' },
  { value: 'success', label: 'Success' },
  { value: 'danger', label: 'Danger' },
  { value: 'warning', label: 'Warning' },
  { value: 'info', label: 'Info' },
  { value: 'inverse', label: 'Inverse' },
  { value: 'secondary', label: 'Secondary' },
];

const styleOptions = [
  { value: 'styled', label: 'styled' },
  { value: 'solid', label: 'solid' },
  { value: 'outline', label: 'outline' },
  { value: 'subtle', label: 'subtle' },
  { value: 'text', label: 'text' },
];

const sizeOptions = [
  { value: 'xs', label: 'Extra small' },
  { value: 'sm', label: 'Small' },
  { value: '', label: 'Medium' },
  { value: 'lg', label: 'Large' },
];

const roundedOptions = [
  { value: 'default', label: 'default' },
  { value: 'pill', label: 'pill' },
  { value: 'square', label: 'square' },
];

function selectControl(ariaLabel, state, options) {
  return {
    select: {
      class: 'form-control form-control-sm',
      'aria-label': ariaLabel,
      onChange: (e) => { state.$val = e.target.value; },
      _: options.map(({ value, label }) => ({
        option: {
          value,
          ...(state.val === value ? { selected: true } : {}),
          _: label,
        }
      })),
    }
  };
}

function radioGroup(name, ariaLabel, state, options) {
  return {
    div: {
      class: 'btn-group text-capitalize btn-group-sm',
      role: 'group',
      'aria-label': ariaLabel,
      _: options.map(({ value, label }) => ({
        label: {
          class: 'btn-check btn-outline theme-secondary',
          _: [
            {
              input: {
                type: 'radio',
                name,
                value,
                ...(state.val === value ? { checked: true } : {}),
                onChange: (e) => { state.$val = e.target.value; },
              }
            },
            label,
          ],
        },
      })),
    }
  };
}

function Playground() {
  const color = this.state('primary');
  const style = this.state('styled');
  const size = this.state('');
  const rounded = this.state('default');
  this.view(() => {
    let roundedClass = '';
    if (rounded.val === 'pill') {
      roundedClass = 'rounded-pill';
    } else if (rounded.val === 'square') {
      roundedClass = 'rounded-0';
    }
    const mode = style.val === 'styled' ? 'solid' : style.val;
    const styled = style.val === 'styled';
    const buttonProps = {
      mode,
      theme: color.val,
      size: size.val || null,
      styled,
      class: roundedClass,
    };
    const exampleButtonsProps = Object.keys(buttonProps).reduce((t, k) => {
      let v = buttonProps[k];
      if (v === null) {
        return t;
      }
      if (typeof(v) === 'string') {
        if (v === '') {
          return t;
        }
        v = `'${v}'`;
      }
      return t + k + ': ' + v + ', ';
    }, '');
    return [
      { h3: { _: 'Playground' } },
        { p: { _: 'Use the controls to preview how Button props combine. Choose a color, mode, size, and border radius to see the result.' } },
      {
        [ExampleBlock]: {
          example: [
            {
              div: {
                class: 'bg-1 p-3 fs-sm rounded-3 mb-3', _: [
                  {
                    div: {
                      class: 'd-flex flex-wrap gap-3', _: [
                        {
                          div: {
                            class: 'vstack gap-1', _: [
                              { label: { class: 'form-label fw-semibold mb-0', _: 'Color' } },
                              selectControl('Button color', color, colorOptions),
                            ]
                          }
                        },
                        {
                          div: {
                            class: 'vstack gap-1 flex-grow-0', _: [
                              { label: { class: 'form-label fw-semibold mb-0', _: 'Style' } },
                              radioGroup('btn-style', 'Button style', style, styleOptions),
                            ]
                          }
                        },
                        {
                          div: {
                            class: 'vstack gap-1', _: [
                              { label: { class: 'form-label fw-semibold mb-0', _: 'Size' } },
                              selectControl('Button size', size, sizeOptions),
                            ]
                          }
                        },
                        {
                          div: {
                            class: 'vstack gap-1 flex-grow-0', _: [
                              { label: { class: 'form-label fw-semibold mb-0', _: 'Rounded' } },
                              radioGroup('btn-rounded', 'Button rounded', rounded, roundedOptions),
                            ]
                          }
                        },
                      ]
                    }
                  },
                ]
              }
            },
            {
              div: {
                class: 'd-flex flex-wrap align-items-start gap-2', _: [
                  { [Button]: { ...buttonProps, _: 'Button' } },
                  {
                    [Button]: {
                      ...buttonProps, _: [
                        { [Icon]: { key: 'arrow-left'} },
                        'Left icon',
                      ]
                    }
                  },
                  {
                    [Button]: {
                      ...buttonProps, _: [
                        'Right icon',
                        { [Icon]: { key: 'arrow-right'} },
                      ]
                    }
                  },
                  { [Button]: { ...buttonProps, icon: true, ariaLabel: 'Icon only', _: { [Icon]: { key: 'plus-lg'} }, } },
                ]
              }
            },
          ],
          code: `
              import com from "@xso/com";

              import {Button, Icon} from "@xso/ui";

              function ButtonPlaygroundExample() {
                  this.view(() => [
                      { [Button]: { ${exampleButtonsProps + '_: \'Button\''} } },
                      { [Button]: { ${exampleButtonsProps + `_: [
                          { [Icon]: { key: 'arrow-left'} },
                          'Left icon'
                      ]`} } },
                      { [Button]: { ${exampleButtonsProps + `_: [
                          'Right icon',
                          { [Icon]: { key: 'arrow-right'} }
                      ]`} } },
                      { [Button]: { ${exampleButtonsProps + `icon: true, ariaLabel: 'Icon only', _: {
                          [Icon]: { key: 'plus-lg'} }`}
                      } } },
                  ]);
              }

              export default com(ButtonPlaygroundExample);
          `
        }
      },
    ];
  });
}

export default com(Playground);
