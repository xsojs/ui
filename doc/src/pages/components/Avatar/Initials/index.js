import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Avatar} from "@xso/ui";

const themes = [
    { theme: 'primary', label: 'CD' },
    { theme: 'accent', label: 'EF' },
    { theme: 'success', label: 'GG' },
    { theme: 'danger', label: 'GH' },
    { theme: 'warning', label: 'IJ' },
    { theme: 'info', label: 'KL' },
    { theme: 'inverse', label: 'MN' },
    { theme: 'secondary', label: 'OP' },
];

function Initials() {
    this.view(() => [
        { h4: { _: 'Initials' } },
        { p: { _: 'Place text inside Avatar for an initials-based avatar. Set theme for contextual color and subtle for a softer background.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: [
                    { [Avatar]: { _: 'AB' } },
                    ...themes.map(({ theme, label }) => ({
                        [Avatar]: { theme, _: label },
                    })),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function InitialsAvatarExample() {
                    this.view(() => [
                        { [Avatar]: { _: 'AB' } },
                        { [Avatar]: { theme: 'primary', _: 'CD' } },
                        { [Avatar]: { theme: 'success', _: 'EF' } },
                    ]);
                }

                export default com(InitialsAvatarExample);
            `
        } },
        { p: { _: 'Set subtle to use a subtler theme background.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: [
                    { [Avatar]: { _: 'AB' } },
                    ...themes.map(({ theme, label }) => ({
                        [Avatar]: { subtle: true, theme, _: label },
                    })),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function SubtleAvatarExample() {
                    this.view(() => [
                        { [Avatar]: { subtle: true, theme: 'primary', _: 'CD' } },
                        { [Avatar]: { subtle: true, theme: 'success', _: 'EF' } },
                    ]);
                }

                export default com(SubtleAvatarExample);
            `
        } },
    ]);
}

export default com(Initials);
