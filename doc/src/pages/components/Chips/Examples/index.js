import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips, Icon} from "@xso/ui";
import {placeholder, userIconPath} from "../helpers";

function Examples() {
    this.view(() => [
        { h3: { _: 'Examples' } },
        { p: { _: 'Use Chips for standalone chips. Set src for an avatar image, icon for a leading icon, and dismissible for a remove button.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: { _: 'Basic chip' } },
                    { [Chips]: { src: placeholder('M'), alt: '', _: 'With avatar' } },
                    { [Chips]: {
                        icon: { [Icon]: { _: { path: { d: userIconPath } } } },
                        _: 'With icon',
                    } },
                    { [Chips]: { dismissible: true, _: 'Dismissible' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips, Icon} from "@xso/ui";

                function ChipsExample() {
                    this.view(() => [
                        { [Chips]: { _: 'Basic chip' } },
                        { [Chips]: { src: 'avatar.jpg', alt: '', _: 'With avatar' } },
                        { [Chips]: {
                            icon: { [Icon]: { _: { path: { d: 'M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6' } } } },
                            _: 'With icon',
                        } },
                        { [Chips]: { dismissible: true, _: 'Dismissible' } },
                    ]);
                }

                export default com(ChipsExample);
            `
        } },
        { p: { _: 'Chips have one size and do not scale with the parent font size. Static chips have no hover effect; a dismiss button has its own hover and focus state.' } },
    ]);
}

export default com(Examples);
