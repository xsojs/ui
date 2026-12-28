import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips, Icon} from "@xso/ui";
import {placeholder} from "../helpers";

function Customize() {
    this.view(() => [
        { h3: { _: 'Customize' } },
        { h4: { _: 'Composition' } },
        { p: { _: 'Use Chips.Icon, Chips.Image, and Chips.Dismiss to compose chip content directly and control its order. The convenience props are shortcuts for these subcomponents.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: { theme: 'primary', _: [
                        { [Chips.Icon]: { iconKey: 'person' } },
                        'Composed chip',
                        { [Chips.Dismiss]: { label: 'Remove composed chip' } },
                    ] } },
                    { [Chips]: { _: [
                        { [Chips.Image]: { src: placeholder('A'), alt: '' } },
                        'Avatar chip',
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function ComposedChipsExample() {
                    this.view(() => [
                        { [Chips]: { theme: 'primary', _: [
                            { [Chips.Icon]: { iconKey: 'person' } },
                            'Composed chip',
                            { [Chips.Dismiss]: { label: 'Remove composed chip' } },
                        ] } },
                        { [Chips]: { _: [
                            { [Chips.Image]: { src: 'avatar.jpg', alt: '' } },
                            'Avatar chip',
                        ] } },
                    ]);
                }

                export default com(ComposedChipsExample);
            `
        } },
        { h4: { _: 'Dismiss behavior' } },
        { p: { _: 'Clicking a dismiss button removes its chip from the DOM and calls onDismiss(event, chip). Call event.preventDefault() in onDismiss to keep the chip in place, or simplify by passing dismissible with a custom dismissLabel or dismissIcon.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: {
                        theme: 'warning',
                        dismissible: true,
                        dismissLabel: 'Remove tag',
                        _: 'Custom label',
                    } },
                    { [Chips]: {
                        theme: 'info',
                        dismissible: true,
                        dismissIcon: { [Icon]: {
                            class: 'chip-dismiss-icon',
                            _: { path: { d: 'M2.5 4h11a.5.5 0 0 0 0-1h-3V2.5A1.5 1.5 0 0 0 9 1H7a1.5 1.5 0 0 0-1.5 1.5V3h-3a.5.5 0 0 0 0 1zM4 5v8.5A1.5 1.5 0 0 0 5.5 15h5a1.5 1.5 0 0 0 1.5-1.5V5z' } },
                        } },
                        _: 'Custom icon',
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function CustomDismissChipExample() {
                    this.view(() => [
                        { [Chips]: {
                            theme: 'warning',
                            dismissible: true,
                            dismissLabel: 'Remove tag',
                            _: 'Custom label',
                        } },
                        { [Chips]: {
                            theme: 'info',
                            dismissible: true,
                            onDismiss: (event, chip) => {
                                console.log('Removing', chip.textContent);
                            },
                            _: 'Uses a custom dismiss icon',
                        } },
                    ]);
                }

                export default com(CustomDismissChipExample);
            `
        } },
    ]);
}

export default com(Customize);
