import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function ButtonPlugin() {
    this.view(() => [
        { h3: { _: 'Button plugin' } },
        { p: { _: 'Use toggle to create on/off buttons controlled by Bootstrap’s button plugin.' } },
        { div: { class: 'alert theme-info', role: 'alert', _: 'These buttons are announced as buttons with a pressed state, unlike checkbox-based toggle buttons.' } },
        { h4: { _: 'Toggle states' } },
        { p: { _: 'Set toggle to button to add data-bs-toggle="button". Set ariaPressed to true or false, and use active to start in the pressed state.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Toggle button',
                        } },
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            active: true,
                            toggle: 'button',
                            ariaPressed: true,
                            _: 'Active toggle button',
                        } },
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            disabled: true,
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Disabled toggle button',
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Toggle button',
                        } },
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            active: true,
                            toggle: 'button',
                            ariaPressed: true,
                            _: 'Active toggle button',
                        } },
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            disabled: true,
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Disabled toggle button',
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: {
                            tag: 'a',
                            href: '#',
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Toggle link',
                        } },
                        { [Button]: {
                            tag: 'a',
                            href: '#',
                            mode: 'solid',
                            theme: 'primary',
                            active: true,
                            toggle: 'button',
                            ariaPressed: true,
                            _: 'Active toggle link',
                        } },
                        { [Button]: {
                            tag: 'a',
                            mode: 'solid',
                            theme: 'primary',
                            disabled: true,
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Disabled toggle link',
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: {
                            tag: 'a',
                            href: '#',
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Toggle link',
                        } },
                        { [Button]: {
                            tag: 'a',
                            href: '#',
                            mode: 'solid',
                            theme: 'primary',
                            active: true,
                            toggle: 'button',
                            ariaPressed: true,
                            _: 'Active toggle link',
                        } },
                        { [Button]: {
                            tag: 'a',
                            mode: 'solid',
                            theme: 'primary',
                            disabled: true,
                            toggle: 'button',
                            ariaPressed: false,
                            _: 'Disabled toggle link',
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { div: { class: 'alert theme-warning', role: 'alert', _: 'Always set ariaPressed. Bootstrap adds a missing aria-pressed attribute when the page loads, but setting it explicitly keeps the initial state correct.' } },
        { h4: { _: 'Via data attributes' } },
        { table: {
            class: 'table',
            _: [
                { thead: { _: { tr: { _: [
                    { th: { _: 'Attribute' } },
                    { th: { _: 'Description' } },
                ] } } } },
                { tbody: { _: { tr: { _: [
                    { td: { _: { code: { _: 'data-bs-toggle="button"' } } } },
                    { td: { _: 'Toggles the button’s active (pressed) state via the Button plugin.' } },
                ] } } } },
            ],
        } },
        { h4: { _: 'Methods' } },
        { p: { _: 'Create a button instance with the Bootstrap button constructor, for example:' } },
        { pre: { _: { code: { _: "const bsButton = new bootstrap.Button('#myButton')" } } } },
        { table: {
            class: 'table',
            _: [
                { thead: { _: { tr: { _: [
                    { th: { _: 'Method' } },
                    { th: { _: 'Description' } },
                ] } } } },
                { tbody: { _: [
                    { tr: { _: [
                        { td: { _: { code: { _: 'dispose' } } } },
                        { td: { _: 'Destroys an element’s button. (Removes stored data on the DOM element)' } },
                    ] } },
                    { tr: { _: [
                        { td: { _: { code: { _: 'getInstance' } } } },
                        { td: { _: [
                            'Static method which allows you to get the button instance associated with a DOM element, you can use it like this: ',
                            { code: { _: 'bootstrap.Button.getInstance(element)' } },
                            '.',
                        ] } },
                    ] } },
                    { tr: { _: [
                        { td: { _: { code: { _: 'getOrCreateInstance' } } } },
                        { td: { _: [
                            'Static method which returns a button instance associated with a DOM element or creates a new one in case it wasn’t initialized. You can use it like this: ',
                            { code: { _: 'bootstrap.Button.getOrCreateInstance(element)' } },
                            '.',
                        ] } },
                    ] } },
                    { tr: { _: [
                        { td: { _: { code: { _: 'toggle' } } } },
                        { td: { _: 'Toggles push state. Gives the button the appearance that it has been activated.' } },
                    ] } },
                ] } },
            ],
        } },
    ]);
}

export default com(ButtonPlugin);
