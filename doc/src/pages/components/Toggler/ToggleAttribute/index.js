import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Toggler} from "@xso/ui";

function ToggleAttribute() {
    this.view(() => [
        { h3: { _: 'Toggle attribute' } },
        { p: { _: 'Set attribute to the name of an attribute to toggle and value to the value that turns it on. For example, attribute: "hidden" with value: "true" toggles the hidden attribute. Use a target element so the trigger remains available to toggle it back.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-2 flex-column align-items-start', _: [
                    { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        toggle: 'toggler',
                        target: '#togglerAttributeExample',
                        _: 'Toggle hidden attribute',
                    } },
                    { [Toggler]: {
                        toggle: false,
                        id: 'togglerAttributeExample',
                        class: 'w-100 p-3 rounded border',
                        attribute: 'hidden',
                        value: 'true',
                        _: 'Click the button to toggle the hidden attribute on this element.',
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toggler} from "@xso/ui";

                function TogglerAttributeExample() {
                    this.view(() => [
                        { div: { class: 'd-flex gap-2 flex-column align-items-start', _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                toggle: 'toggler',
                                target: '#togglerAttributeExample',
                                _: 'Toggle hidden attribute',
                            } },
                            { [Toggler]: {
                                toggle: false,
                                id: 'togglerAttributeExample',
                                class: 'w-100 p-3 rounded border',
                                attribute: 'hidden',
                                value: 'true',
                                _: 'Click the button to toggle the hidden attribute on this element.',
                            } },
                        ] } },
                    ]);
                }

                export default com(TogglerAttributeExample);
            `
        } },
        { p: { _: 'You can also toggle disabled on a fieldset to disable all controls within, or toggle aria attributes with string values where appropriate.' } },
    ]);
}

export default com(ToggleAttribute);
