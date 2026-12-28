import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";
import {openDialogButton, dialogExample} from "../helpers";

function StaticBackdrop() {
    this.view(() => [
        { h3: { _: 'Static backdrop' } },
        { p: { _: 'Set backdrop to "static" to keep the dialog open when clicking outside it. Set backdrop to false to hide the backdrop entirely. Use keyboard to control whether Escape closes the dialog.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogStatic', 'Open static backdrop dialog'),
                dialogExample({
                    id: 'dialogStatic',
                    title: 'Static backdrop',
                    backdrop: 'static',
                    body: { p: { _: 'I will not close if you click outside of me. Use the close button or press Escape.' } },
                    footer: [
                        { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                    ],
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function StaticBackdropDialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#staticBackdropDialog',
                            _: 'Open static backdrop dialog',
                        } },
                        { [Dialog]: {
                            id: 'staticBackdropDialog',
                            backdrop: 'static',
                            ariaLabelledBy: 'staticBackdropDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'staticBackdropDialogLabel', _: 'Static backdrop' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: {
                                    p: { _: 'I will not close if you click outside of me. Use the close button or press Escape.' },
                                } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(StaticBackdropDialogExample);
            `
        } },
    ]);
}

export default com(StaticBackdrop);
