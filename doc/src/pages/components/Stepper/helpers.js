import {Stepper} from "@xso/ui";

export const defaultLabels = ['Create account', 'Confirm email', 'Update profile', 'Finish'];

export function stepItems(labels = defaultLabels, props = {}) {
    return labels.map((label, index) => {
        const itemProps = typeof props === 'function' ? props(label, index) : props;
        return { [Stepper.Item]: {
            ...itemProps,
            _: label,
        } };
    });
}
