import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";
import {defaultLabels, stepItems} from "../helpers";

function Responsive() {
    this.view(() => [
        { h3: { _: 'Responsive' } },
        { p: { _: 'Set horizontal to a breakpoint name such as sm, md, lg, xl, or 2xl to make the stepper horizontal at that container width and up. Responsive horizontal classes use container queries, so wrap the stepper in a parent with the contains-inline utility.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'contains-inline', _: [
                    { [Stepper]: { horizontal: 'sm', _: stepItems(defaultLabels, (label, index) => (
                        index < 2 ? { active: true } : {}
                    )) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperResponsiveExample() {
                    this.view(() => [
                        { div: { class: 'contains-inline', _: [
                            { [Stepper]: { horizontal: 'sm', _: [
                                { [Stepper.Item]: { active: true, _: 'Create account' } },
                                { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                                { [Stepper.Item]: { _: 'Update profile' } },
                                { [Stepper.Item]: { _: 'Finish' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(StepperResponsiveExample);
            `
        } },
    ]);
}

export default com(Responsive);
