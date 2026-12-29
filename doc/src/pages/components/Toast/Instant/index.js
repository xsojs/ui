import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Toast} from "@xso/ui";
import {simpleToast} from "../helpers";

function Instant() {
    this.view(() => [
        { h3: { _: 'Instant' } },
        { p: { _: 'Toasts fade in and out by default. Set instant to true to add toast-instant and disable the animation. The show and hide methods then finish immediately, and shown.bs.toast and hidden.bs.toast fire right away.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-1 p-3 rounded', _: [
                    simpleToast({
                        instant: true,
                        text: 'This toast appears and disappears instantly.',
                    }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastInstantExample() {
                    this.view(() => [
                        { [Toast]: {
                            instant: true,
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
                                    { small: { _: '11 mins ago' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: 'This toast appears and disappears instantly.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastInstantExample);
            `
        } },
    ]);
}

export default com(Instant);
