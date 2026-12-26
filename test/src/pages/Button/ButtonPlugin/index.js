import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function ButtonPlugin() {
    this.view(() => [
        { h3: { _: 'Button plugin' } },
        { p: { _: 'The button plugin allows you to create simple on/off toggle buttons.' } },
        { div: { class: 'alert theme-info', role: 'alert', _: 'Visually, these toggle buttons are identical to our input toggle buttons, but are conveyed differently by assistive technologies. Checkbox toggles will be announced by screen readers as "checked"/"not checked" as they are checkboxes under the hood. The JavaScript toggle buttons are announced as "button"/"button pressed". It’s up to you to decide which approach makes more sense for your use case.' } },
        { h4: { _: 'Toggle states' } },
        { p: { _: 'Add data-bs-toggle="button" to toggle a button’s active state. Also add aria-pressed so assistive technologies announce the control as a toggle button. Use aria-pressed="false" for the default state. If you’re pre-toggling a button, add the .active class and aria-pressed="true".' } },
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
        { div: { class: 'alert theme-warning', role: 'alert', _: 'aria-pressed has no default value. A button without it is announced as a plain button, not as a toggle. As a safety net, Bootstrap adds the missing attribute to every [data-bs-toggle="button"] on DOMContentLoaded, using the .active class to pick the value. Write it in your markup anyway, so the state is correct before our JavaScript runs.' } },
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
        { p: { _: 'You can create a button instance with the button constructor, for example:' } },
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
