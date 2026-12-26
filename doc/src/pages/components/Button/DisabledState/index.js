import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function DisabledState() {
    this.view(() => [
        { h3: { _: 'Disabled state' } },
        { p: { _: 'Set disabled to true to disable a Button. Native buttons and inputs receive the disabled attribute.' } },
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
        { p: { _: 'For links, disabled adds the .disabled class and aria-disabled="true". If href is present, Button also adds tabindex="-1".' } },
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
        { p: { _: 'This is the markup generated for a disabled link with href.' } },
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
        { p: { _: 'Use custom JavaScript if you also need to prevent the link from navigating.' } },
    ]);
}

export default com(DisabledState);
