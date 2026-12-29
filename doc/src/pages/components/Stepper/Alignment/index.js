import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Stepper} from "@xso/ui";
import {stepItems} from "../helpers";

function alignmentItems(firstLabel) {
    return stepItems([firstLabel, 'Confirm email', 'Update profile', 'Finish'], (label, index) => (
        index < 2 ? { active: true } : {}
    ));
}

function Alignment() {
    this.view(() => [
        { h3: { _: 'Alignment' } },
        { p: { _: 'Horizontal steppers use an inline grid to keep steps equal in width. Use text alignment utilities on a parent element to center or right-align a stepper, or set class to w-100 on the stepper to stretch it full width.' } },
        { h4: { _: 'Centered' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'text-center', _: [
                    { [Stepper]: { horizontal: true, _: alignmentItems('Center stepper') } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperCenterExample() {
                    this.view(() => [
                        { div: { class: 'text-center', _: [
                            { [Stepper]: { horizontal: true, _: [
                                { [Stepper.Item]: { active: true, _: 'Center stepper' } },
                                { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                                { [Stepper.Item]: { _: 'Update profile' } },
                                { [Stepper.Item]: { _: 'Finish' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(StepperCenterExample);
            `
        } },
        { h4: { _: 'End aligned' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'text-end', _: [
                    { [Stepper]: { horizontal: true, _: alignmentItems('End stepper') } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperEndExample() {
                    this.view(() => [
                        { div: { class: 'text-end', _: [
                            { [Stepper]: { horizontal: true, _: [
                                { [Stepper.Item]: { active: true, _: 'End stepper' } },
                                { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                                { [Stepper.Item]: { _: 'Update profile' } },
                                { [Stepper.Item]: { _: 'Finish' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(StepperEndExample);
            `
        } },
        { h4: { _: 'Full width' } },
        { p: { _: 'Set class to w-100 to make the stepper full width. Items stretch to fill the available space, and text alignment does not affect full-width steppers.' } },
        { [ExampleBlock]: {
            example: [
                { [Stepper]: { horizontal: true, class: 'w-100', _: alignmentItems('Full stepper') } },
            ],
            code: `
                import com from "@xso/com";

                import {Stepper} from "@xso/ui";

                function StepperFullWidthExample() {
                    this.view(() => [
                        { [Stepper]: { horizontal: true, class: 'w-100', _: [
                            { [Stepper.Item]: { active: true, _: 'Full stepper' } },
                            { [Stepper.Item]: { active: true, _: 'Confirm email' } },
                            { [Stepper.Item]: { _: 'Update profile' } },
                            { [Stepper.Item]: { _: 'Finish' } },
                        ] } },
                    ]);
                }

                export default com(StepperFullWidthExample);
            `
        } },
    ]);
}

export default com(Alignment);
