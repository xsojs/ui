import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";
import {defaultLabels, stepItems} from "../helpers";

function Basic() {
    this.view(() => [
        { h3: { _: 'Basic' } },
        { p: { _: 'A basic vertical stepper. Set active on the completed and current steps; inactive steps show the default step style.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { _: stepItems(defaultLabels, (label, index) => (
                    index < 2 ? { active: true } : {}
                )) } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperBasicExample() {
                    this.view(() => [
                        { [Stepper]: { _: [
                            { [Stepper.Item]: { active: true, _: 'Create account' } },
                            { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                            { [Stepper.Item]: { _: 'Update profile' } },
                            { [Stepper.Item]: { _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperBasicExample);
            `
        } },
    ]);
}

export default com(Basic);
