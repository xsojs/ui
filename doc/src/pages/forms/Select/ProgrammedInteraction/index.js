import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Field, Select, Button} from "@xso/ui";

const SimpleSelectExamplePlayground = com(function SimpleSelectExamplePlayground() {
  const simpleSelect = this.ref();
  const selection = this.state();
  this.view(() => [
    { [Field]: {
      label: 'Simple select',
      input: simpleSelect.set({ [Select]: {
        value: selection.val,
        onChange: () => selection.$val = simpleSelect.current.value(),
        _: [
          { [Select.Option]: { value: 0, disabled: true, selected: true, _: 'Choose one…' } },
          { [Select.Option]: { value: 1, _: 'One' } },
          { [Select.Option]: { value: 2, _: 'Two' } },
          { [Select.Option]: { value: 3, _: 'Three' } },
        ]
      } }),
    } },
    { div: {
      _: [
        { span: { class: 'theme-inverse theme-subtle', _: 'Selection: '} },
        selection.val
      ]
    } },
    { [Button.Group]: {
      _: [
        { [Button]: { onClick: ()=> simpleSelect.current.value(1), _: 'One' } },
        { [Button]: { onClick: ()=> simpleSelect.current.value(2), _: 'Two' } },
        { [Button]: { onClick: ()=> simpleSelect.current.value(3), _: 'Three' } },
        { [Button]: { onClick: ()=> simpleSelect.current.value(null), _: 'Clear' } },
      ],
    } },
  ]);
});

const MultipleSelectExamplePlayground = com(function MultipleSelectExamplePlayground() {
  const multipleSelect = this.ref();
  const selection = this.state();
  this.view(() => [
    { [Field]: {
      label: 'Multiple select',
      input: multipleSelect.set({ [Select]: {
        multiple: true,
        value: selection.val,
        onChange: () =>selection.$val = multipleSelect.current.value(),
        _: [
          { [Select.Option]: { value: 1, _: 'One' } },
          { [Select.Option]: { value: 2, _: 'Two' } },
          { [Select.Option]: { value: 3, _: 'Three' } },
        ]
      } }),
    } },
    { div: {
      _: [
        { span: { class: 'theme-inverse theme-subtle', _: 'Selection: '} },
        JSON.stringify(selection.val)
      ]
    } },
    { [Button.Group]: {
      divider: true,
      _: [
        { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([1]), _: 'One' } },
        { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([1, 2]), _: 'One, Two' } },
        { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([3]), _: 'Three' } },
        { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value(null), _: 'Clear' } },
      ],
    } },
  ]);
});

function ProgrammedInteraction() {
  const multipleSelect = this.ref();
  const multipleSelection = this.state([]);
  this.view(() => [
    { h3: { _: 'Programmed Interaction' } },
    { p: { _: 'Wrap Select in Field to pair it with a label. Pass multiple or selectSize for multi-select and list sizes.' } },
    { h4: { _: 'Simple' } },
    { p: { _: 'Look at how to interact with a simple select programmatically.' } },
    { [ExampleBlock]: {
      example: [
        { [SimpleSelectExamplePlayground]: {} }
      ],
      code: `
        import com from "@xso/com";

        import {Field, Select, Button} from "@xso/ui";

        function SimpleSelectExample() {
          const simpleSelect = this.ref();
          const selection = this.state();
          this.view(() => [
            { [Field]: {
              label: 'Simple select',
              input: simpleSelect.set({ [Select]: {
                value: selection.val,
                onChange: () => selection.$val = simpleSelect.current.value(),
                _: [
                  { [Select.Option]: { value: 0, disabled: true, selected: true, _: 'Choose one…' } },
                  { [Select.Option]: { value: 1, _: 'One' } },
                  { [Select.Option]: { value: 2, _: 'Two' } },
                  { [Select.Option]: { value: 3, _: 'Three' } },
                ]
              } }),
            } },
            { div: {
              _: [
                { span: { class: 'theme-inverse theme-subtle', _: 'Selection: '} },
                selection.val
              ]
            } },
            { [Button.Group]: {
              _: [
                { [Button]: { onClick: ()=> simpleSelect.current.value(1), _: 'One' } },
                { [Button]: { onClick: ()=> simpleSelect.current.value(2), _: 'Two' } },
                { [Button]: { onClick: ()=> simpleSelect.current.value(3), _: 'Three' } },
                { [Button]: { onClick: ()=> simpleSelect.current.value(null), _: 'Clear' } },
              ],
            } },
          ]);
        }

        export default com(SimpleSelectExample);
      `
    } },
    { h4: { _: 'Multiple' } },
    { p: { _: 'Look at how to interact with a multiple select programmatically.' } },
    { [ExampleBlock]: {
      example: [
        { [MultipleSelectExamplePlayground]: {} }
      ],
      code: `
        import com from "@xso/com";

        import {Field, Select, Button} from "@xso/ui";

        function MultipleSelectExample() {
          const multipleSelect = this.ref();
          const selection = this.state([]);
          this.view(() => [
            { [Field]: {
              label: 'Multiple select',
              input: multipleSelect.set({ [Select]: {
                multiple: true,
                value: selection.val,
                onChange: () => selection.$val = multipleSelect.current.value(),
                _: [
                  { [Select.Option]: { value: 1, _: 'One' } },
                  { [Select.Option]: { value: 2, _: 'Two' } },
                  { [Select.Option]: { value: 3, _: 'Three' } },
                ]
              } }),
            } },
            { div: {
              _: [
                { span: { class: 'theme-inverse theme-subtle', _: 'Selection: '} },
                JSON.stringify(selection.val)
              ]
            } },
            { [Button.Group]: {
              _: [
                { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([1]), _: 'One' } },
                { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([1, 2]), _: 'One, Two' } },
                { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value([3]), _: 'Three' } },
                { [Button]: { mode: 'solid', onClick: ()=> multipleSelect.current.value(null), _: 'Clear' } },
              ],
            } },
          ]);
        }

        export default com(MultipleSelectExample);
      `
    } },
  ]);
}

export default com(ProgrammedInteraction);
