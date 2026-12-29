import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Toggler} from "@xso/ui";

function MultipleElements() {
    this.view(() => [
        { h3: { _: 'Multiple elements' } },
        { p: { _: 'Use a class selector in target to toggle multiple matching elements. Each target reads its own value and attribute, so targets can toggle different classes.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-2', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        class: 'align-self-start',
                        toggle: 'toggler',
                        target: '.togglerExampleClass1',
                        _: 'Toggle',
                    } },
                    { [Toggler]: {
                        toggle: false,
                        class: 'w-100 p-3 rounded border togglerExampleClass1',
                        value: 'bg-subtle-info',
                        _: 'Use button to toggle bg-subtle-info',
                    } },
                    { [Toggler]: {
                        toggle: false,
                        class: 'w-100 p-3 rounded border togglerExampleClass1',
                        value: 'bg-subtle-warning',
                        _: 'Use button to toggle bg-subtle-warning',
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toggler} from "@xso/ui";

                function TogglerMultipleExample() {
                    this.view(() => [
                        { div: { class: 'vstack gap-2', _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                class: 'align-self-start',
                                toggle: 'toggler',
                                target: '.togglerExampleClass1',
                                _: 'Toggle',
                            } },
                            { [Toggler]: {
                                toggle: false,
                                class: 'w-100 p-3 rounded border togglerExampleClass1',
                                value: 'bg-subtle-info',
                                _: 'Use button to toggle bg-subtle-info',
                            } },
                            { [Toggler]: {
                                toggle: false,
                                class: 'w-100 p-3 rounded border togglerExampleClass1',
                                value: 'bg-subtle-warning',
                                _: 'Use button to toggle bg-subtle-warning',
                            } },
                        ] } },
                    ]);
                }

                export default com(TogglerMultipleExample);
            `
        } },
    ]);
}

export default com(MultipleElements);
