import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips} from "@xso/ui";

function Disabled() {
    this.view(() => [
        { h3: { _: 'Disabled' } },
        { p: { _: 'Set disabled to true to prevent interaction and reduce opacity. Button chips get the disabled attribute; link and other chips get .disabled and aria-disabled="true".' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: { disabled: true, _: 'Disabled chip' } },
                    { [Chips]: { tag: 'button', theme: 'primary', disabled: true, _: 'Disabled button' } },
                    { [Chips]: { tag: 'a', href: '#', theme: 'secondary', disabled: true, _: 'Disabled link' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function DisabledChipsExample() {
                    this.view(() => [
                        { [Chips]: { disabled: true, _: 'Disabled chip' } },
                        { [Chips]: { tag: 'button', theme: 'primary', disabled: true, _: 'Disabled button' } },
                        { [Chips]: { tag: 'a', href: '#', theme: 'secondary', disabled: true, _: 'Disabled link' } },
                    ]);
                }

                export default com(DisabledChipsExample);
            `
        } },
    ]);
}

export default com(Disabled);
