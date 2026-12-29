import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme on active Stepper.Item elements to apply contextual colors to the step number and connector.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { horizontal: true, _: [
                    { [Stepper.Item]: { active: true, theme: 'accent', _: 'Create account' } },
                    { [Stepper.Item]: { _: 'Confirm email' } },
                    { [Stepper.Item]: { active: true, theme: 'success', _: 'Update profile' } },
                    { [Stepper.Item]: { active: true, theme: 'danger', _: 'Finish' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperVariantsExample() {
                    this.view(() => [
                        { [Stepper]: { horizontal: true, _: [
                            { [Stepper.Item]: { active: true, theme: 'accent', _: 'Create account' } },
                            { [Stepper.Item]: { _: 'Confirm email' } },
                            { [Stepper.Item]: { active: true, theme: 'success', _: 'Update profile' } },
                            { [Stepper.Item]: { active: true, theme: 'danger', _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperVariantsExample);
            `
        } },
    ]);
}

export default com(Variants);
