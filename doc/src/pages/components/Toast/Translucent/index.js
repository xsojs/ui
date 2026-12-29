import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleToast} from "../helpers";

function Translucent() {
    this.view(() => [
        { h3: { _: 'Translucent' } },
        { p: { _: 'Toasts are slightly translucent by default. Set translucent to true to add toast-translucent for a backdrop blur and saturation filter.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-black p-3 rounded', _: [
                    simpleToast({
                        translucent: true,
                        smallClass: 'fg-2',
                        text: 'Hello, world! This is a translucent toast message.',
                    }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastTranslucentExample() {
                    this.view(() => [
                        { [Toast]: {
                            translucent: true,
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
                                    { small: { class: 'fg-2', _: '11 mins ago' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: 'Hello, world! This is a translucent toast message.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastTranslucentExample);
            `
        } },
    ]);
}

export default com(Translucent);
