import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function ButtonTags() {
    this.view(() => [
        { h3: { _: 'Button tags' } },
        { p: { _: 'Button renders a <button> element by default. Use tag to render an <a> or <input> instead.' } },
        { p: { _: 'When tag is a, Button adds role="button" automatically. Set role explicitly if you need a different role.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', href: '#', _: 'Link' } },
                        { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Button' } },
                        { [Button]: { tag: 'input', type: 'button', mode: 'solid', theme: 'primary', value: 'Input' } },
                        { [Button]: { tag: 'input', type: 'submit', mode: 'solid', theme: 'primary', value: 'Submit' } },
                        { [Button]: { tag: 'input', type: 'reset', mode: 'solid', theme: 'primary', value: 'Reset' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex flex-wrap gap-2',
                            _: [
                                { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', href: '#', _: 'Link' } },
                                { [Button]: { type: 'submit', mode: 'solid', theme: 'primary', _: 'Button' } },
                                { [Button]: { tag: 'input', type: 'button', mode: 'solid', theme: 'primary', value: 'Input' } },
                                { [Button]: { tag: 'input', type: 'submit', mode: 'solid', theme: 'primary', value: 'Submit' } },
                                { [Button]: { tag: 'input', type: 'reset', mode: 'solid', theme: 'primary', value: 'Reset' } },
                            ],
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(ButtonTags);
