import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";

const labels = [
    'Create your account',
    'Verify your email address',
    'Complete your profile setup',
    'Add a payment method',
    'Review and confirm',
    'Finish onboarding',
];

function Overflow() {
    this.view(() => [
        { h3: { _: 'Overflow' } },
        { p: { _: 'Wrap a horizontal stepper in Stepper.Overflow to enable horizontal scrolling when steps overflow. Stepper.Overflow defaults tabindex to 0 and sets role="region" when ariaLabel is provided so keyboard and screen reader users can scroll and identify the region.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper.Overflow]: { ariaLabel: 'Account setup steps', style: { maxWidth: '540px' }, _: [
                    { [Stepper]: { horizontal: true, _: labels.map((label, index) => ({
                        [Stepper.Item]: { active: index < 2, _: label },
                    })) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperOverflowExample() {
                    this.view(() => [
                        { [Stepper.Overflow]: { ariaLabel: 'Account setup steps', _: [
                            { [Stepper]: { horizontal: true, _: [
                                { [Stepper.Item]: { active: true, _: 'Create your account' } },
                                { [Stepper.Item]: { active: true, _: 'Verify your email address' } },
                                { [Stepper.Item]: { _: 'Complete your profile setup' } },
                                { [Stepper.Item]: { _: 'Add a payment method' } },
                                { [Stepper.Item]: { _: 'Review and confirm' } },
                                { [Stepper.Item]: { _: 'Finish onboarding' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(StepperOverflowExample);
            `
        } },
    ]);
}

export default com(Overflow);
