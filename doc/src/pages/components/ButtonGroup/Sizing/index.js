import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function group(label, size, ariaLabel) {
    return { [Button.Group]: {
        ...(size ? { size } : {}),
        ariaLabel,
        _: [
            { [Button]: { mode: 'outline', theme: 'primary', _: 'Left' } },
            { [Button]: { mode: 'outline', theme: 'primary', _: 'Middle' } },
            { [Button]: { mode: 'outline', theme: 'primary', _: 'Right' } },
        ],
    } };
}

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'Set size on Button.Group to lg, sm, or xs. The size applies to all buttons in the group.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-3 flex-column align-items-start', _: [
                    group('large', 'lg', 'Large button group'),
                    group('default', null, 'Default button group'),
                    group('small', 'sm', 'Small button group'),
                    group('extra small', 'xs', 'Extra small button group'),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function SizingExample() {
                    this.view(() => [
                        { [Button.Group]: { size: 'lg', ariaLabel: 'Large button group', _: [
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Left' } },
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Middle' } },
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Right' } },
                        ] } },
                        { [Button.Group]: { size: 'sm', ariaLabel: 'Small button group', _: [
                            { [Button]: { mode: 'outline', theme: 'primary', _: 'Left' } },
                        ] } },
                    ]);
                }

                export default com(SizingExample);
            `
        } },
    ]);
}

export default com(Sizing);
