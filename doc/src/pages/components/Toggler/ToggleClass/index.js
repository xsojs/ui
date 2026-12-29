import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Toggler} from "@xso/ui";

function ToggleClass() {
    this.view(() => [
        { h3: { _: 'Toggle class' } },
        { p: { _: 'Set value to a class name to toggle it on click. Attribute defaults to class, so data-bs-attribute can be omitted.' } },
        { [ExampleBlock]: {
            example: [
                { [Toggler]: {
                    class: 'w-100 p-3 rounded border',
                    value: 'fg-danger',
                    _: 'Click to toggle fg-danger',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Toggler} from "@xso/ui";

                function TogglerClassExample() {
                    this.view(() => [
                        { [Toggler]: {
                            class: 'w-100 p-3 rounded border',
                            value: 'fg-danger',
                            _: 'Click to toggle fg-danger',
                        } },
                    ]);
                }

                export default com(TogglerClassExample);
            `
        } },
    ]);
}

export default com(ToggleClass);
