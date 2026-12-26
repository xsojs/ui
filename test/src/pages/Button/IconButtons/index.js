import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button, icon} from "@xso/ui";

function IconButtons() {
    this.view(() => [
        { h3: { _: 'Icon buttons' } },
        { p: { _: 'Use .btn-icon for square buttons that contain only an icon. This class sets aspect-ratio: 1 and removes padding, making the button perfectly square based on its min-height. Always include an aria-label attribute on icon-only buttons to ensure they are accessible to screen reader users.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { icon: true, ariaLabel: 'Magic', _: icon('magic') } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: icon('check2') } },
                        { [Button]: { mode: 'outline', theme: 'secondary', icon: true, ariaLabel: 'Auto theme', _: icon('circle-half') } },
                        { [Button]: { mode: 'subtle', theme: 'warning', icon: true, ariaLabel: 'Light theme', _: icon('sun-fill') } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, icon} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { icon: true, ariaLabel: 'Magic', _: icon('magic') } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: icon('check2') } },
                        { [Button]: { mode: 'outline', theme: 'secondary', icon: true, ariaLabel: 'Auto theme', _: icon('circle-half') } },
                        { [Button]: { mode: 'subtle', theme: 'warning', icon: true, ariaLabel: 'Light theme', _: icon('sun-fill') } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Combine with size classes for different icon button sizes:' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap align-items-center gap-2',
                    _: [
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'xs', ariaLabel: 'Confirm', _: icon('check2', 12) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'sm', ariaLabel: 'Confirm', _: icon('check2', 14) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: icon('check2', 16) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'lg', ariaLabel: 'Confirm', _: icon('check2', 20) } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, icon} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'xs', ariaLabel: 'Confirm', _: icon('check2', 12) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'sm', ariaLabel: 'Confirm', _: icon('check2', 14) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, ariaLabel: 'Confirm', _: icon('check2', 16) } },
                        { [Button]: { mode: 'solid', theme: 'primary', icon: true, size: 'lg', ariaLabel: 'Confirm', _: icon('check2', 20) } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(IconButtons);
