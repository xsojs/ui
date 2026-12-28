import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";
import {openDialogButton, dialogExample} from "../helpers";

function swapDialogFor(id, title, body, target, action) {
    return dialogExample({
        id,
        title,
        body: { p: { _: body } },
        footer: [
            { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
            { [Button]: {
                mode: 'solid',
                theme: 'primary',
                toggle: 'dialog',
                target,
                _: action,
            } },
        ],
    });
}

function Swapping() {
    this.view(() => [
        { h3: { _: 'Swapping dialogs' } },
        { p: { _: 'When a toggle trigger is inside an open dialog, clicking it swaps dialogs. The new dialog opens before the current one closes so the backdrop stays visible without a flash. A trigger targeting its own open dialog does nothing; use dismiss: "dialog" to close it.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogSwap1', 'Open first dialog'),
                swapDialogFor('dialogSwap1', 'First dialog', 'Click below to swap to a second dialog. The backdrop stays visible with no flash.', '#dialogSwap2', 'Go to second dialog'),
                swapDialogFor('dialogSwap2', 'Second dialog', 'This is the second dialog. You can swap back to the first, or close this one entirely.', '#dialogSwap1', 'Back to first dialog'),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function SwappingDialogsExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', toggle: 'dialog', target: '#swapDialog1', _: 'Open first dialog' } },
                        { [Dialog]: {
                            id: 'swapDialog1',
                            ariaLabelledBy: 'swapDialog1Label',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'swapDialog1Label', _: 'First dialog' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'Click below to swap to a second dialog.' } } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', toggle: 'dialog', target: '#swapDialog2', _: 'Go to second dialog' } },
                                ] } },
                            ],
                        } },
                        { [Dialog]: {
                            id: 'swapDialog2',
                            ariaLabelledBy: 'swapDialog2Label',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'swapDialog2Label', _: 'Second dialog' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'This is the second dialog.' } } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', toggle: 'dialog', target: '#swapDialog1', _: 'Back to first dialog' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(SwappingDialogsExample);
            `
        } },
    ]);
}

export default com(Swapping);
