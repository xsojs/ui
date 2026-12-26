import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function ButtonTags() {
    this.view(() => [
        { h3: { _: 'Button tags' } },
        { p: { _: 'The .btn classes are designed to be used with the <button> element. However, you can also use these classes on <a> or <input> elements (though some browsers may apply a slightly different rendering).' } },
        { p: { _: 'When using button classes on <a> elements that are used to trigger in-page functionality (like collapsing content), rather than linking to new pages or sections within the current page, these links should be given a role="button" to appropriately convey their purpose to assistive technologies such as screen readers.' } },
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
