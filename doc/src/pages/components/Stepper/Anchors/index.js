import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";

function Anchors() {
    this.view(() => [
        { h3: { _: 'With anchors' } },
        { p: { _: 'Use Stepper.Link when steps link across multiple pages. Add role="button" when steps link across sections in the same document, or use Stepper.Button for button elements.' } },
        { h4: { _: 'Anchors' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { tag: 'div', _: [
                    { [Stepper.Link]: { role: 'button', active: true, _: 'Create account' } },
                    { [Stepper.Link]: { role: 'button', active: true, _: 'Confirm email' } },
                    { [Stepper.Link]: { role: 'button', theme: 'secondary', _: 'Update profile' } },
                    { [Stepper.Link]: { role: 'button', theme: 'secondary', _: 'Finish' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperAnchorsExample() {
                    this.view(() => [
                        { [Stepper]: { tag: 'div', _: [
                            { [Stepper.Link]: { role: 'button', active: true, _: 'Create account' } },
                            { [Stepper.Link]: { role: 'button', active: true, _: 'Confirm email' } },
                            { [Stepper.Link]: { role: 'button', theme: 'secondary', _: 'Update profile' } },
                            { [Stepper.Link]: { role: 'button', theme: 'secondary', _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperAnchorsExample);
            `
        } },
        { h4: { _: 'Buttons' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { tag: 'div', _: [
                    { [Stepper.Button]: { active: true, _: 'Create account' } },
                    { [Stepper.Button]: { active: true, _: 'Confirm email' } },
                    { [Stepper.Button]: { theme: 'secondary', _: 'Update profile' } },
                    { [Stepper.Button]: { theme: 'secondary', _: 'Finish' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperButtonsExample() {
                    this.view(() => [
                        { [Stepper]: { tag: 'div', _: [
                            { [Stepper.Button]: { active: true, _: 'Create account' } },
                            { [Stepper.Button]: { active: true, _: 'Confirm email' } },
                            { [Stepper.Button]: { theme: 'secondary', _: 'Update profile' } },
                            { [Stepper.Button]: { theme: 'secondary', _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperButtonsExample);
            `
        } },
    ]);
}

export default com(Anchors);
