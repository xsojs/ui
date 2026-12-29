import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Placeholder, Toast} from "@xso/ui";
import {toastThemes} from "../helpers";

function variantToast(theme) {
    return { [Toast]: {
        theme,
        show: true,
        autohide: false,
        _: [
            { [Toast.Header]: { _: [
                { [Placeholder]: { width: 20, height: 20, background: '#007aff', class: 'rounded me-2' } },
                { strong: { class: 'me-auto', _: 'Bootstrap' } },
                { small: { class: 'opacity-60', _: '2 seconds ago' } },
                { [Button.Close]: { dismiss: 'toast' } },
            ] } },
            { [Toast.Body]: { _: [
                `This toast is a ${theme} themed toast.`,
                { div: { class: 'hstack gap-2 mt-2', _: [
                    { [Button]: { mode: 'solid', size: 'sm', _: 'Take action' } },
                    { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                ] } },
            ] } },
        ],
    } };
}

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme to a theme color to apply it to the whole toast. Theme color utilities can also be applied to individual elements inside the toast.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack gap-3', _: toastThemes.map((theme) => variantToast(theme)) } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastVariantsExample() {
                    this.view(() => [
                        { [Toast]: {
                            theme: 'primary',
                            show: true,
                            autohide: false,
                            _: [
                                { [Toast.Header]: { _: [
                                    { [Placeholder]: {
                                        width: 20,
                                        height: 20,
                                        background: '#007aff',
                                        class: 'rounded me-2',
                                    } },
                                    { strong: { class: 'me-auto', _: 'Bootstrap' } },
                                    { small: { class: 'opacity-60', _: '2 seconds ago' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: [
                                    'This toast is a primary themed toast.',
                                    { div: { class: 'hstack gap-2 mt-2', _: [
                                        { [Button]: { mode: 'solid', size: 'sm', _: 'Take action' } },
                                        { [Button]: { mode: 'solid', theme: 'secondary', size: 'sm', dismiss: 'toast', _: 'Close' } },
                                    ] } },
                                ] } },
                            ],
                        } },
                        { [Toast]: {
                            theme: 'accent',
                            show: true,
                            autohide: false,
                            _: [
                                { [Toast.Header]: { _: [
                                    { strong: { class: 'me-auto', _: 'Bootstrap' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: 'This toast is an accent themed toast.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastVariantsExample);
            `
        } },
    ]);
}

export default com(Variants);
