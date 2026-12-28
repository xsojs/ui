import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {openDialogButton, dialogExample} from "../helpers";

function animationCode(name, prop, title, text) {
    return `
                function ${name}DialogExample() {
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            toggle: 'dialog',
                            target: '#${prop}Dialog',
                            _: 'Open ${title.toLowerCase()} dialog',
                        } },
                        { [Dialog]: {
                            id: '${prop}Dialog',
                            ${prop}: true,
                            ariaLabelledBy: '${prop}DialogLabel',
                            _: [
                                { [Dialog.Header]: { _: [
                                    { [Dialog.Title]: { id: '${prop}DialogLabel', _: '${title}' } },
                                    { [Button.Close]: { dismiss: 'dialog' } },
                                ] } },
                                { [Dialog.Body]: { _: { p: { _: '${text}' } } } },
                                { [Dialog.Footer]: { _: [
                                    { [Button]: { mode: 'solid', theme: 'secondary', dismiss: 'dialog', _: 'Close' } },
                                    { [Button]: { mode: 'solid', theme: 'primary', _: 'Save changes' } },
                                ] } },
                            ],
                        } },
                    ]);
                }

                export default com(${name}DialogExample);
            `;
}

function Animations() {
    this.view(() => [
        { h3: { _: 'Animations' } },
        { p: { _: 'Dialogs fade and animate by default. Set instant to true to skip transitions, or use slideDown or slideUp to slide from the top or bottom of the viewport.' } },
        { h4: { _: 'Instant' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogInstant', 'Instant dialog'),
                dialogExample({
                    id: 'dialogInstant',
                    title: 'Instant dialog',
                    instant: true,
                    body: { p: { _: 'This dialog does not animate and appears instantly on open and close.' } },
                }),
            ],
            code: animationCode('Instant', 'instant', 'Instant dialog', 'This dialog does not animate and appears instantly on open and close.'),
        } },
        { h4: { _: 'Slide down' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogSlideDown', 'Slide down dialog'),
                dialogExample({
                    id: 'dialogSlideDown',
                    title: 'Slide down dialog',
                    slideDown: true,
                    body: { p: { _: 'This dialog slides down from the top of the viewport.' } },
                }),
            ],
            code: animationCode('SlideDown', 'slideDown', 'Slide down dialog', 'This dialog slides down from the top of the viewport.'),
        } },
        { h4: { _: 'Slide up' } },
        { [ExampleBlock]: {
            example: [
                openDialogButton('#dialogSlideUp', 'Slide up dialog'),
                dialogExample({
                    id: 'dialogSlideUp',
                    title: 'Slide up dialog',
                    slideUp: true,
                    body: { p: { _: 'This dialog slides up from the bottom of the viewport.' } },
                }),
            ],
            code: animationCode('SlideUp', 'slideUp', 'Slide up dialog', 'This dialog slides up from the bottom of the viewport.'),
        } },
    ]);
}

export default com(Animations);
