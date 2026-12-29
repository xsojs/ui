import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Toggler} from "@xso/ui";

function RemoveExisting() {
    this.view(() => [
        { h3: { _: 'Remove existing' } },
        { p: { _: 'If the element already has the class specified in value, the first click removes it and clicking again adds it back.' } },
        { [ExampleBlock]: {
            example: [
                { [Toggler]: {
                    class: 'w-100 p-3 rounded border bg-subtle-info',
                    value: 'bg-subtle-info',
                    _: 'Starts with bg-subtle-info. Click to remove it.',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Toggler} from "@xso/ui";

                function TogglerRemoveExample() {
                    this.view(() => [
                        { [Toggler]: {
                            class: 'w-100 p-3 rounded border bg-subtle-info',
                            value: 'bg-subtle-info',
                            _: 'Starts with bg-subtle-info. Click to remove it.',
                        } },
                    ]);
                }

                export default com(TogglerRemoveExample);
            `
        } },
    ]);
}

export default com(RemoveExisting);
