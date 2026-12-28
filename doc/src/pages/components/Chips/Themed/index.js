import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips} from "@xso/ui";
import {themeColors} from "../helpers";

function themedChips() {
    return [
        { [Chips]: { _: 'Default' } },
        ...themeColors.map(({ theme, label }) => ({
            [Chips]: { theme, _: label },
        })),
    ];
}

function Themed() {
    this.view(() => [
        { h3: { _: 'Themed chips' } },
        { p: { _: 'Set theme to a Bootstrap theme color. Chips use the subtle theme tokens by default, leaving a clear active state.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: themedChips() } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function ThemedChipsExample() {
                    this.view(() => [
                        { [Chips]: { _: 'Default' } },
                        { [Chips]: { theme: 'primary', _: 'Primary' } },
                        { [Chips]: { theme: 'accent', _: 'Accent' } },
                        { [Chips]: { theme: 'success', _: 'Success' } },
                        { [Chips]: { theme: 'danger', _: 'Danger' } },
                        { [Chips]: { theme: 'warning', _: 'Warning' } },
                        { [Chips]: { theme: 'info', _: 'Info' } },
                        { [Chips]: { theme: 'inverse', _: 'Inverse' } },
                        { [Chips]: { theme: 'secondary', _: 'Secondary' } },
                    ]);
                }

                export default com(ThemedChipsExample);
            `
        } },
        { h4: { _: 'Themed groups' } },
        { p: { _: 'Apply a theme class to a parent container to color all chips inside it. Set theme on an individual Chip to override the group.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'theme-primary d-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: { _: 'Default' } },
                    { [Chips]: { active: true, _: 'Active' } },
                    { [Chips]: { theme: 'success', _: 'Success override' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function ThemedChipGroupExample() {
                    this.view(() => [
                        { div: { class: 'theme-primary d-flex flex-wrap gap-2', _: [
                            { [Chips]: { _: 'Default' } },
                            { [Chips]: { active: true, _: 'Active' } },
                            { [Chips]: { theme: 'success', _: 'Success override' } },
                        ] } },
                    ]);
                }

                export default com(ThemedChipGroupExample);
            `
        } },
    ]);
}

export default com(Themed);
