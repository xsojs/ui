import com from '@xso/com';
import css from '@xso/css';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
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
        { p: { _: 'Use mode to choose solid, outline, subtle, or text, and theme to choose the color. The mode classes work without requiring the base .btn class.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'gap-2 '+ css({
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
                            class: 'gap-2 '+ css({
                                display: 'grid',
                                gridTemplateColumns: 'repeat(4, 1fr)',
                                '@media only screen and (max-width: 1200px)': {
                                    gridTemplateColumns: 'repeat(2, 1fr)',
                                }
                            }),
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
            { strong: { _: 'Accessibility tip: Using color to convey meaning' } },
            { p: { class: 'mb-0', _: 'Color is visual only. Make sure the button’s meaning is clear from its text, or add hidden text with .visually-hidden when needed.' } },
        ] } },
    ]);
}

export default com(Variants);
