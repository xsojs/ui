import com from '@xso/com';
import ExampleBlock from "../../../components/ExampleBlock/index.js";
import {Label, Range, Field} from "@xso/ui";

const themes = ['primary', 'accent', 'success', 'danger', 'warning', 'info', 'inverse', 'secondary'];

function RangePage() {
    this.view(() => [
        { h1: { _: 'Range' } },
        { p: { _: 'Use Range to render Bootstrap 6 range inputs with a filled track, value bubble, tick marks, and theme colors.' } },
        { h3: { _: 'Overview' } },
        { p: { _: 'Wrap a range input in .form-range through the Range component. The Bootstrap plugin keeps the fill in sync automatically.' } },
        { [ExampleBlock]: {
            example: [
                { [Label]: { for: 'range1', _: 'Example range' } },
                { [Range]: { id: 'range1' } },
            ],
            code: `
                import com from "@xso/com";

                import {Label, Range} from "@xso/ui";

                function RangeExample() {
                    this.view(() => [
                        { [Label]: { for: 'range1', _: 'Example range' } },
                        { [Range]: { id: 'range1' } },
                    ]);
                }

                export default com(RangeExample);
            `
        } },
        { h3: { _: 'Theme colors' } },
        { p: { _: 'Set theme on Range to change the track fill and thumb color.' } },
        { [ExampleBlock]: {
            example: themes.map((theme) => ({
                [Range]: { theme, ariaLabel: `Example ${theme} range` },
            })),
            code: `
                import com from "@xso/com";

                import {Range} from "@xso/ui";

                function RangeThemeExample() {
                    this.view(() => [
                        { [Range]: { theme: 'primary', ariaLabel: 'Example primary range' } },
                        { [Range]: { theme: 'success', ariaLabel: 'Example success range' } },
                    ]);
                }

                export default com(RangeThemeExample);
            `
        } },
        { h3: { _: 'Disabled, min/max, and steps' } },
        { p: { _: 'Pass disabled, min, max, and step props directly to Range.' } },
        { [ExampleBlock]: {
            example: [
                { [Label]: { for: 'disabledRange', _: 'Disabled range' } },
                { [Range]: { id: 'disabledRange', disabled: true } },
                { [Label]: { for: 'range2', _: 'Example range' } },
                { [Range]: { id: 'range2', min: 0, max: 5 } },
                { [Label]: { for: 'range3', _: 'Example range with steps' } },
                { [Range]: { id: 'range3', min: 0, max: 5, step: 0.5 } },
            ],
            code: `
                import com from "@xso/com";

                import {Label, Range} from "@xso/ui";

                function RangeOptionsExample() {
                    this.view(() => [
                        { [Label]: { for: 'disabledRange', _: 'Disabled range' } },
                        { [Range]: { id: 'disabledRange', disabled: true } },
                        { [Label]: { for: 'range3', _: 'Example range' } },
                        { [Range]: { id: 'range3', min: 0, max: 5, step: 0.5 } },
                    ]);
                }

                export default com(RangeOptionsExample);
            `
        } },
        { h3: { _: 'Value bubble and tick marks' } },
        { p: { _: 'Set bubble to add a value bubble. Use list with a datalist element to render tick marks.' } },
        { [ExampleBlock]: {
            example: [
                { [Label]: { for: 'rangeBubble', _: 'Brightness' } },
                { [Range]: { id: 'rangeBubble', min: 0, max: 100, value: 60, bubble: true } },
                { [Label]: { for: 'rangeTicks', _: 'Temperature' } },
                { [Range]: { id: 'rangeTicks', min: 0, max: 100, step: 25, value: 50, list: 'rangeTicksList' } },
                { datalist: { id: 'rangeTicksList', _: [
                    { option: { value: 0, label: 'Cold' } },
                    { option: { value: 25 } },
                    { option: { value: 50, label: 'Mild' } },
                    { option: { value: 75 } },
                    { option: { value: 100, label: 'Hot' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Label, Range} from "@xso/ui";

                function RangeExtrasExample() {
                    this.view(() => [
                        { [Label]: { for: 'rangeBubble', _: 'Brightness' } },
                        { [Range]: { id: 'rangeBubble', value: 60, bubble: true } },
                        { [Label]: { for: 'rangeTicks', _: 'Temperature' } },
                        { [Range]: { id: 'rangeTicks', list: 'rangeTicksList' } },
                        { datalist: { id: 'rangeTicksList', _: [
                            { option: { value: 0, label: 'Cold' } },
                            { option: { value: 50, label: 'Mild' } },
                            { option: { value: 100, label: 'Hot' } },
                        ] } },
                    ]);
                }

                export default com(RangeExtrasExample);
            `
        } },
        { h3: { _: 'With form field' } },
        { p: { _: 'Wrap Range in Field to pair it with a label and description.' } },
        { [ExampleBlock]: {
            example: [
                { [Field]: {
                    label: 'Volume',
                    input: { [Range]: { bubble: true } },
                    text: 'Adjust the volume level.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Field, Range} from "@xso/ui";

                function RangeFieldExample() {
                    this.view(() => [
                        { [Field]: {
                            label: 'Volume',
                            input: { [Range]: { bubble: true } },
                            text: 'Adjust the volume level.',
                        } },
                    ]);
                }

                export default com(RangeFieldExample);
            `
        } },
        { h3: { _: 'CSS' } },
        { p: { _: 'Range uses CSS variables for track fill, thumb, bubble, and tick styles. Override them with the style prop or custom CSS.' } },
    ]);
}

export default com(RangePage);
