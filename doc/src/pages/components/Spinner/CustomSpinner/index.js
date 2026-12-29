import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Icon} from "@xso/ui";

const paths = [
    { path: { d: 'M8 1V4' } },
    { path: { opacity: '0.8', d: 'M3.05 3.05L5.17 5.17' } },
    { path: { opacity: '0.6', d: 'M4 8L1 8' } },
    { path: { opacity: '0.5', d: 'M5.17 10.83L3.05 12.95' } },
    { path: { opacity: '0.4', d: 'M8 12V15' } },
    { path: { opacity: '0.3', d: 'M10.83 10.83L12.95 12.95' } },
    { path: { opacity: '0.2', d: 'M15 8L12 8' } },
    { path: { opacity: '0.1', d: 'M12.95 3.05L10.83 5.17' } },
];

function CustomSpinner() {
    this.view(() => [
        { h3: { _: 'Custom spinners' } },
        { p: { _: 'Add the spinner-rotate class to an Icon to rotate a custom SVG spinner. Wrap it in a status element with a visually hidden label for accessibility.' } },
        { [ExampleBlock]: {
            example: [
                { span: { role: 'status', class: 'd-inline-flex', _: [
                    { [Icon]: {
                        class: 'spinner-rotate',
                        fill: 'none',
                        stroke: 'currentColor',
                        strokeWidth: 2,
                        strokeLinecap: 'round',
                        _: paths,
                    } },
                    { span: { class: 'visually-hidden', _: 'Loading…' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Icon} from "@xso/ui";

                function SpinnerCustomExample() {
                    this.view(() => [
                        { span: { role: 'status', class: 'd-inline-flex', _: [
                            { [Icon]: {
                                class: 'spinner-rotate',
                                fill: 'none',
                                stroke: 'currentColor',
                                strokeWidth: 2,
                                strokeLinecap: 'round',
                                _: [
                                    { path: { d: 'M8 1V4' } },
                                    { path: { opacity: '0.8', d: 'M3.05 3.05L5.17 5.17' } },
                                    { path: { opacity: '0.6', d: 'M4 8L1 8' } },
                                    { path: { opacity: '0.5', d: 'M5.17 10.83L3.05 12.95' } },
                                    { path: { opacity: '0.4', d: 'M8 12V15' } },
                                    { path: { opacity: '0.3', d: 'M10.83 10.83L12.95 12.95' } },
                                    { path: { opacity: '0.2', d: 'M15 8L12 8' } },
                                    { path: { opacity: '0.1', d: 'M12.95 3.05L10.83 5.17' } },
                                ],
                            } },
                            { span: { class: 'visually-hidden', _: 'Loading…' } },
                        ] } },
                    ]);
                }

                export default com(SpinnerCustomExample);
            `
        } },
    ]);
}

export default com(CustomSpinner);
