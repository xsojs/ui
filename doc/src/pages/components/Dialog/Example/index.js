import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDialogButton, dialogExample} from "../helpers";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Open a modal dialog with a trigger Button. Use Dialog.Header, Dialog.Title, Dialog.Body, and Dialog.Footer to compose the content. Include a Button.Close to keep a visible dismiss control in the header.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogExample', 'Open dialog'),
                dialogExample({
                    id: 'dialogExample',
                    title: 'Dialog title',
                    body: { p: { _: 'This is a native dialog element. It uses the browser’s built-in modal behavior for accessibility and focus management.' } },
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function DialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#exampleDialog',
                            _: 'Open dialog',
                        } },
                        { [Dialog]: {
                            id: 'exampleDialog',
                            ariaLabelledBy: 'exampleDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'exampleDialogLabel', _: 'Dialog title' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: {
                                    p: { _: 'This is a native dialog element. It uses the browser’s built-in modal behavior for accessibility and focus management.' },
                                } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DialogExample);
            `
        } },
    ]);
}

export default com(Example);
