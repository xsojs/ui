import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips} from "@xso/ui";

function Active() {
    this.view(() => [
        { h3: { _: 'Active state' } },
        { p: { _: 'Set active to true to use the solid bg and contrast theme tokens. Use it for toggle-style chip selections.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: { theme: 'primary', _: 'Default' } },
                    { [Chips]: { theme: 'primary', active: true, _: 'Active' } },
                    { [Chips]: { theme: 'success', _: 'Default' } },
                    { [Chips]: { theme: 'success', active: true, _: 'Active' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function ActiveChipsExample() {
                    this.view(() => [
                        { [Chips]: { theme: 'primary', _: 'Default' } },
                        { [Chips]: { theme: 'primary', active: true, _: 'Active' } },
                        { [Chips]: { theme: 'success', _: 'Default' } },
                        { [Chips]: { theme: 'success', active: true, _: 'Active' } },
                    ]);
                }

                export default com(ActiveChipsExample);
            `
        } },
    ]);
}

export default com(Active);
