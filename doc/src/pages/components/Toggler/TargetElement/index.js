import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Toggler} from "@xso/ui";

function TargetElement() {
    this.view(() => [
        { h3: { _: 'Target element' } },
        { p: { _: 'Use Button with toggle set to "toggler" and target set to a selector to toggle another element. Put value and attribute on the target Toggler with toggle set to false.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-2 flex-column align-items-start', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        toggle: 'toggler',
                        target: '#togglerExample1',
                        _: 'Toggle',
                    } },
                    { [Toggler]: {
                        toggle: false,
                        id: 'togglerExample1',
                        class: 'w-100 p-3 rounded border',
                        value: 'bg-2',
                        _: 'Use button to change bg-2',
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toggler} from "@xso/ui";

                function TogglerTargetExample() {
                    this.view(() => [
                        { div: { class: 'd-flex gap-2 flex-column align-items-start', _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                toggle: 'toggler',
                                target: '#togglerExample1',
                                _: 'Toggle',
                            } },
                            { [Toggler]: {
                                toggle: false,
                                id: 'togglerExample1',
                                class: 'w-100 p-3 rounded border',
                                value: 'bg-2',
                                _: 'Use button to change bg-2',
                            } },
                        ] } },
                    ]);
                }

                export default com(TogglerTargetExample);
            `
        } },
    ]);
}

export default com(TargetElement);
