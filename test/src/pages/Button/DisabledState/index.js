import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function DisabledState() {
    this.view(() => [
        { h3: { _: 'Disabled state' } },
        { p: { _: 'Make buttons look inactive by adding the disabled boolean attribute to any <button> element. Disabled buttons have pointer-events: none, preventing hover and active states from triggering, and some additional styling to indicate the disabled state.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', disabled: true, _: 'Primary button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', disabled: true, _: 'Button' } },
                        { [Button]: { mode: 'outline', theme: 'primary', disabled: true, _: 'Primary button' } },
                        { [Button]: { mode: 'outline', theme: 'secondary', disabled: true, _: 'Button' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', disabled: true, _: 'Primary button' } },
                        { [Button]: { mode: 'solid', theme: 'secondary', disabled: true, _: 'Button' } },
                        { [Button]: { mode: 'outline', theme: 'primary', disabled: true, _: 'Primary button' } },
                        { [Button]: { mode: 'outline', theme: 'secondary', disabled: true, _: 'Button' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Disabled buttons using the <a> element behave a bit different. Use the .disabled class instead of the attribute on <a> elements to make them visually appear disabled. If you need to keep the href attribute, you may need additional HTML to fully disable the link functionality.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', disabled: true, _: 'Primary link' } },
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'secondary', disabled: true, _: 'Link' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', disabled: true, _: 'Primary link' } },
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'secondary', disabled: true, _: 'Link' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'If there’s an href attribute, add tabindex="-1" and aria-disabled="true" to prevent keyboard focus and assistive technologies from interacting with the link.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: [
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', href: '#', disabled: true, _: 'Primary link' } },
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'secondary', href: '#', disabled: true, _: 'Link' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'primary', href: '#', disabled: true, _: 'Primary link' } },
                        { [Button]: { tag: 'a', mode: 'solid', theme: 'secondary', href: '#', disabled: true, _: 'Link' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'You may also want to use custom JavaScript to disable the link functionality altogether.' } },
    ]);
}

export default com(DisabledState);
