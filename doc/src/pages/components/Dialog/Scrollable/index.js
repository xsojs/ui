import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDialogButton, dialogExample} from "../helpers";

function Scrollable() {
    const paragraphs = [
        { p: { _: 'This is some placeholder content to show the scrolling behavior for dialogs. The dialog body can exceed the dialog’s inner height so content scrolls while the header and footer remain fixed.' } },
    ];
    for (let i = 0; i < 12; i++) {
        paragraphs.push({ p: { _: `Scrollable content line ${i + 1}. Use scrollable to keep the dialog body scrollable within the viewport.` } });
    }
    paragraphs.push({ p: { _: 'This content should appear at the bottom after you scroll.' } });
    this.view(() => [
        { h3: { _: 'Scrollable' } },
        { p: { _: 'Set scrollable to true to scroll the dialog body while keeping the header and footer fixed. Give Dialog.Title tabindex and autofocus when you want focus to start on a non-interactive heading.' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogScrollable', 'Launch scrollable body dialog'),
                dialogExample({
                    id: 'dialogScrollable',
                    title: 'Scrollable body',
                    scrollable: true,
                    body: paragraphs,
                }),
            ],
            code: `
                import com from "@xso/com";

                import {Button, Dialog} from "@xso/ui";

                function ScrollableDialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#scrollableBodyDialog',
                            _: 'Launch scrollable body dialog',
                        } },
                        { [Dialog]: {
                            id: 'scrollableBodyDialog',
                            scrollable: true,
                            ariaLabelledBy: 'scrollableBodyDialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: 'scrollableBodyDialogLabel', tabindex: '-1', autofocus: true, _: 'Scrollable body' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: [
                                    { p: { _: 'This dialog body scrolls while the header and footer remain fixed.' } },
                                    // Add enough content to exceed the dialog height.
                                    { p: { _: 'This content appears at the bottom after scrolling.' } },
                                ] } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(ScrollableDialogExample);
            `
        } },
    ]);
}

export default com(Scrollable);
