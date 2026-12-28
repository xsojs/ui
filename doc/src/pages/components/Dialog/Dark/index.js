import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDialogButton, dialogExample} from "../helpers";

function Dark() {
    this.view(() => [
        { h3: { _: 'Dark dialog' } },
        { p: { _: 'Set dark to true to add data-bs-theme="dark" to the dialog. Use theme to set another data-bs-theme value. Dark dialogs use the inverted theme tokens for their content and controls.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogDark', 'Open dark dialog'),
                dialogExample({
                    id: 'dialogDark',
                    title: 'Dark dialog title',
                    dark: true,
                    body: { p: { _: 'This is a native dialog element, only it is set to dark mode. It uses the browser’s built-in modal behavior for accessibility and focus management.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function DarkDialogExample() {
                    this.view(() => [
                        { [Button]: { mode: 'solid', theme: 'primary', toggle: 'dialog', target: '#darkDialog', _: 'Open dark dialog' } },
                        { [Dialog]: {
                            id: 'darkDialog',
                            dark: true,
                            ariaLabelledBy: 'darkDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'darkDialogLabel', _: 'Dark dialog title' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: 'This is a native dialog element set to dark mode.' } } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DarkDialogExample);
            `
        } },
    ]);
}

export default com(Dark);
