import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Dialog} from "@xso/ui";

function WithoutJavaScript() {
    this.view(() => [
        { h3: { _: 'Without JavaScript' } },
        { p: { _: 'Supported browsers can open and close dialogs with the Invoker Commands API. Set commandfor to the dialog id and command to "show-modal" on the trigger, then use command="close" on dismiss controls. Dialog still initializes its Bootstrap instance for other behavior, but opening and closing work without JavaScript.' } },
        { p: { _: 'The Invoker Commands API is not supported in all browsers. Use toggle: "dialog" and dismiss: "dialog" when you need guaranteed support, plugin options, events, or animated close.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    commandfor: 'dialogInvoker',
                    command: 'show-modal',
                    _: 'Open dialog',
                } },
                { [Dialog]: {
                    id: 'dialogInvoker',
                    ariaLabelledBy: 'dialogInvokerLabel',
                    _: [
                        { [Dialog.Header]: { _: [
                            { [Dialog.Title]: { id: 'dialogInvokerLabel', _: 'Invoker Commands' } },
                            { [Button.Close]: { commandfor: 'dialogInvoker', command: 'close' } },
                        ] } },
                        { [Dialog.Body]: { _: {
                            p: { _: [
                                'This dialog opens with ',
                                { code: { _: 'command="show-modal"' } },
                                ' and closes with ',
                                { code: { _: 'command="close"' } },
                                '. No Bootstrap JavaScript is involved in the toggle.',
                            ] },
                        } } },
                        { [Dialog.Footer]: { _: [
                            { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                commandfor: 'dialogInvoker',
                                command: 'close',
                                _: 'Close',
                            } },
                        ] } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function DialogInvokerExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            commandfor: 'invokerDialog',
                            command: 'show-modal',
                            _: 'Open dialog',
                        } },
                        { [Dialog]: {
                            id: 'invokerDialog',
                            ariaLabelledBy: 'invokerDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'invokerDialogLabel', _: 'Invoker Commands' } },
                                    { [Button.Close]: { commandfor: 'invokerDialog', command: 'close' } },
                                ] } },
                                { [Dialog.Body]: { _: {
                                    p: { _: 'This dialog opens with command="show-modal" and closes with command="close".' },
                                } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', commandfor: 'invokerDialog', command: 'close', _: 'Close' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(DialogInvokerExample);
            `
        } },
    ]);
}

export default com(WithoutJavaScript);
