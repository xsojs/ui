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

const styledVariables = [
    { variable: '--bs-btn-gradient-start', description: 'Top of gradient (default: rgb(255 255 255 / 12.5%))' },
    { variable: '--bs-btn-gradient-end', description: 'Bottom of gradient (default: rgb(0 0 0 / 7.5%))' },
    { variable: '--bs-btn-border-mix-color', description: 'Color to mix with the button background (default: #000)' },
    { variable: '--bs-btn-border-mix-amount', description: 'Amount of color to mix with the button background (default: 10%)' },
    { variable: '--bs-btn-border-hover-mix-amount', description: 'Amount of color to mix with the button background on hover (default: 12.5%)' },
    { variable: '--bs-btn-border-active-mix-amount', description: 'Amount of color to mix with the button background on active (default: 20%)' },
    { variable: '--bs-btn-shadow', description: 'Resting state shadow' },
    { variable: '--bs-btn-active-shadow', description: 'Pressed/active state shadow' },
];

function StyledButtons() {
    this.view(() => [
        { h3: { _: 'Styled buttons' } },
        { p: { _: 'Add visual depth to solid buttons with gradients and shadows using the .btn-styled modifier class. This provides a more three-dimensional appearance that can be customized further with CSS variables.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex flex-wrap gap-2',
                    _: themeColors.map(({ theme, label }) => ({
                        [Button]: {
                            mode: 'solid',
                            styled: true,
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
                                    mode: 'solid',
                                    styled: true,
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
        { p: { _: 'The gradient and shadow can be customized via CSS variables:' } },
        { table: {
            class: 'table',
            _: [
                { thead: { _: { tr: { _: [
                    { th: { _: 'Variable' } },
                    { th: { _: 'Description' } },
                ] } } } },
                { tbody: { _: styledVariables.map(({ variable, description }) => ({
                    tr: { _: [
                        { td: { _: { code: { _: variable } } } },
                        { td: { _: description } },
                    ] }
                })) } },
            ],
        } },
    ]);
}

export default com(StyledButtons);
