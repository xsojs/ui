import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDialogButton, dialogExample} from "../helpers";

function NonModal() {
    this.view(() => [
        { h3: { _: 'Non-modal dialogs' } },
        { p: { _: 'Set modal to false to open a dialog with show() instead of showModal(). Non-modal dialogs have no backdrop, do not trap focus, do not block interaction with the page, and are not rendered in the top layer. They still respond to Escape when keyboard is true.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogNonModal', 'Open non-modal dialog'),
                dialogExample({
                    id: 'dialogNonModal',
                    title: 'Non-modal dialog',
                    modal: false,
                    body: { p: { _: 'This dialog does not block the page. You can still interact with content behind it.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function NonModalDialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#nonModalDialog',
                            _: 'Open non-modal dialog',
                        } },
                        { [Dialog]: {
                            id: 'nonModalDialog',
                            modal: false,
                            ariaLabelledBy: 'nonModalDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'nonModalDialogLabel', _: 'Non-modal dialog' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: {
                                    p: { _: 'This dialog does not block the page. You can still interact with content behind it.' },
                                } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(NonModalDialogExample);
            `
        } },
        { p: { _: 'With JavaScript, create a non-modal dialog with new bootstrap.Dialog(element, { modal: false }).' } },
    ]);
}

export default com(NonModal);
