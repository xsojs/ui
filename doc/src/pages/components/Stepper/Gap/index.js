import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";
import {defaultLabels, stepItems} from "../helpers";

function Gap() {
    this.view(() => [
        { h3: { _: 'Gap' } },
        { p: { _: 'Set gap to customize the spacing between steps through the --bs-stepper-gap CSS variable, or override the variable with style.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { gap: '3rem', _: stepItems(defaultLabels, (label, index) => (
                    index < 2 ? { active: true } : {}
                )) } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperGapExample() {
                    this.view(() => [
                        { [Stepper]: { gap: '3rem', _: [
                            { [Stepper.Item]: { active: true, _: 'Create account' } },
                            { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                            { [Stepper.Item]: { _: 'Update profile' } },
                            { [Stepper.Item]: { _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperGapExample);
            `
        } },
    ]);
}

export default com(Gap);
