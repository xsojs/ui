import com from '@xso/com';
import css from '@xso/css';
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

const modes = ['solid', 'outline', 'subtle', 'text'];

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Compare all button variants and styles at once:' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: css({
                        justifyContent: 'start',
                        gap: '.5rem',
                        display: 'grid',
                        gridTemplateColumns: 'repeat(4, 1fr)',
                        '@media only screen and (max-width: 1200px)': {
                          gridTemplateColumns: 'repeat(2, 1fr)',
                        }
                    }),
                    _: themeColors.map(({ theme, label }) => modes.map((mode) => ({
                        [Button]: {
                            mode,
                            theme,
                            _: label,
                        }
                    }))),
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

                const modes = ['solid', 'outline', 'subtle', 'text'];

                function ButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex flex-wrap gap-2',
                            _: themes.map(({ theme, label }) => modes.map((mode) => ({
                                [Button]: {
                                    mode,
                                    theme,
                                    _: label,
                                }
                            }))),
                        } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { div: { class: 'alert theme-info', role: 'alert', _: [
            { strong: { _: 'Accessibility Tip: Using color to convey meaning' } },
            { p: { class: 'mb-0', _: 'Using color to add meaning only provides a visual indication, which will not be conveyed to users of assistive technologies like screen readers. Please ensure the meaning is obvious from the content itself (e.g., the visible text with a sufficient color contrast) or is included through alternative means, such as additional text hidden with the .visually-hidden class.' } },
        ] } },
    ]);
}

export default com(Variants);
