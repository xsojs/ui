import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, Stepper} from "@xso/ui";

const detailedSteps = [
    { title: 'Create', description: 'Create an account.', active: true },
    { title: 'Confirm', description: 'Confirm your email.', active: true },
    { title: 'Set-up', description: 'Configure your profile.', active: false },
    { title: 'Finish', description: 'Welcome aboard!', active: false },
];

function Complex() {
    this.view(() => [
        { h3: { _: 'Complex' } },
        { p: { _: 'Add content beyond labels to provide context within each step, such as descriptions, helper messages, status indicators, or badges. Set class to align-items-start to align complex content with the step number.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { vertical: true, _: detailedSteps.map(({ title, description, active }) => ({
                    [Stepper.Item]: {
                        active,
                        class: 'align-items-start',
                        _: { div: { class: 'pt-1', _: [
                            { div: { class: 'fw-semibold', _: title } },
                            { small: { class: 'fg-3', _: description } },
                        ] } },
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperComplexExample() {
                    this.view(() => [
                        { [Stepper]: { vertical: true, _: [
                            { [Stepper.Item]: {
                                active: true,
                                class: 'align-items-start',
                                _: { div: { class: 'pt-1', _: [
                                    { div: { class: 'fw-semibold', _: 'Create' } },
                                    { small: { class: 'fg-3', _: 'Create an account.' } },
                                ] } },
                            } },
                            { [Stepper.Item]: {
                                active: true,
                                class: 'align-items-start',
                                _: { div: { class: 'pt-1', _: [
                                    { div: { class: 'fw-semibold', _: 'Confirm' } },
                                    { small: { class: 'fg-3', _: 'Confirm your email.' } },
                                ] } },
                            } },
                            { [Stepper.Item]: {
                                class: 'align-items-start',
                                _: { div: { class: 'pt-1', _: [
                                    { div: { class: 'fw-semibold', _: 'Set-up' } },
                                    { small: { class: 'fg-3', _: 'Configure your profile.' } },
                                ] } },
                            } },
                        ] } },
                    ]);
                }

                export default com(StepperComplexExample);
            `
        } },
        { p: { _: 'Mix Stepper with components such as Badge and theme helpers for richer step states.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { horizontal: true, class: 'w-100', _: [
                    { [Stepper.Item]: { active: true, theme: 'success', _: { div: { _: [
                        { div: { _: 'Create account' } },
                        { [Badge]: { mode: 'subtle', _: 'Complete' } },
                    ] } } } },
                    { [Stepper.Item]: { active: true, theme: 'success', _: { div: { _: [
                        { div: { _: 'Confirm email' } },
                        { [Badge]: { mode: 'subtle', _: 'Complete' } },
                    ] } } } },
                    { [Stepper.Item]: { active: true, theme: 'primary', _: { div: { _: [
                        { div: { _: 'Update profile' } },
                        { [Badge]: { mode: 'subtle', _: 'In-progress' } },
                    ] } } } },
                    { [Stepper.Item]: { theme: 'secondary', _: { div: { _: [
                        { div: { _: 'Finish' } },
                        { [Badge]: { mode: 'subtle', _: 'Pending' } },
                    ] } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, Stepper} from "@xso/ui";

                function StepperComplexBadgesExample() {
                    this.view(() => [
                        { [Stepper]: { horizontal: true, class: 'w-100', _: [
                            { [Stepper.Item]: { active: true, theme: 'success', _: { div: { _: [
                                { div: { _: 'Create account' } },
                                { [Badge]: { mode: 'subtle', _: 'Complete' } },
                            ] } } } },
                            { [Stepper.Item]: { active: true, theme: 'success', _: { div: { _: [
                                { div: { _: 'Confirm email' } },
                                { [Badge]: { mode: 'subtle', _: 'Complete' } },
                            ] } } } },
                            { [Stepper.Item]: { active: true, theme: 'primary', _: { div: { _: [
                                { div: { _: 'Update profile' } },
                                { [Badge]: { mode: 'subtle', _: 'In-progress' } },
                            ] } } } },
                            { [Stepper.Item]: { theme: 'secondary', _: { div: { _: [
                                { div: { _: 'Finish' } },
                                { [Badge]: { mode: 'subtle', _: 'Pending' } },
                            ] } } } },
                        ] } },
                    ]);
                }

                export default com(StepperComplexBadgesExample);
            `
        } },
    ]);
}

export default com(Complex);
