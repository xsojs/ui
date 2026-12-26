import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Icon} from "@xso/ui";

function IconButtons() {
    this.view(() => [
        { h3: { _: 'Icon buttons' } },
        { p: { _: 'Add icon to make the button square and remove its padding. Set ariaLabel on icon-only buttons so screen readers can identify them.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { icon: true, ariaLabel: 'Magic', _: { [Icon]: { key: 'magic'} } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: { [Icon]: { key: 'check2'} } } },
                        { [Button]: { mode: 'outline', theme: 'secondary', icon: true, ariaLabel: 'Auto theme', _: { [Icon]: { key: 'circle-half'} } } },
                        { [Button]: { mode: 'subtle', theme: 'warning', icon: true, ariaLabel: 'Light theme', _: { [Icon]: { key: 'sun-fill'} } } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Icon} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { icon: true, ariaLabel: 'Magic', _: {
                            [Icon]: { key: 'magic'}
                        } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: {
                            [Icon]: { key: 'check2'}
                        } } },
                        { [Button]: { mode: 'outline', theme: 'secondary', icon: true, ariaLabel: 'Auto theme', _: {
                            [Icon]: { key: 'circle-half'}
                        } } },
                        { [Button]: { mode: 'subtle', theme: 'warning', icon: true, ariaLabel: 'Light theme', _: {
                            [Icon]: { key: 'sun-fill'}
                        } } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Combine icon with size to render different icon button sizes.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'xs', ariaLabel: 'Confirm', _: { [Icon]: { key: 'check2', size: 12 } } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'sm', ariaLabel: 'Confirm', _: { [Icon]: { key: 'check2', size: 14 } } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: { [Icon]: { key: 'check2', size: 16 } } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'lg', ariaLabel: 'Confirm', _: { [Icon]: { key: 'check2', size: 20 } } } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Icon} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'xs', ariaLabel: 'Confirm', _: {
                            [Icon]: { key: 'check2', size: 12 }
                        } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'sm', ariaLabel: 'Confirm', _: {
                            [Icon]: { key: 'check2', size: 14 }
                        } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: {
                            [Icon]: { key: 'check2', size: 16 }
                        } } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'lg', ariaLabel: 'Confirm', _: {
                            [Icon]: { key: 'check2', size: 20 }
                        } } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(IconButtons);
