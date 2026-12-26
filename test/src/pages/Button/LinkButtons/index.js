import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

const themeColors = [
    { theme: 'primary', label: 'Primary' },
    { theme: 'accent', label: 'Accent' },
    { theme: 'success', label: 'Success' },
    { theme: 'danger', label: 'Danger' },
    { theme: 'warning', label: 'Warning' },
    { theme: 'info', label: 'Info' },
    { theme: 'inverse', label: 'Inverse' },
    { theme: 'secondary', label: 'Secondary' },
];

function LinkButtons() {
    this.view(() => [
        { h3: { _: 'Link buttons' } },
        { p: { _: 'Use the .btn-link class to create a button that looks like a link.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: { mode: 'link', _: 'Link' } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { mode: 'link', _: 'Link' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Link buttons can also be styled with the theme colors.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: themeColors.map(({ theme, label }) => ({
                        [Button]: {
                            mode: 'link',
                            theme,
                            _: label,
                        }
                    })),
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                const themes = [
                    { theme: 'primary', label: 'Primary' },
                    { theme: 'accent', label: 'Accent' },
                    { theme: 'success', label: 'Success' },
                    { theme: 'danger', label: 'Danger' },
                    { theme: 'warning', label: 'Warning' },
                    { theme: 'info', label: 'Info' },
                    { theme: 'inverse', label: 'Inverse' },
                    { theme: 'secondary', label: 'Secondary' },
                ];

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex flex-wrap gap-2',
                            _: themes.map(({ theme, label }) => ({
                                [Button]: {
                                    mode: 'link',
                                    theme,
                                    _: label,
                                }
                            })),
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
    ]);
}

export default com(LinkButtons);
