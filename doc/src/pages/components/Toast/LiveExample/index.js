import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Toast} from "@xso/ui";
import {toastBody, toastHeader} from "../helpers";

function LiveExample() {
    const show = this.state(false);
    this.view(() => [
        { h3: { _: 'Live example' } },
        { p: { _: 'Toggle the show state to show a toast positioned in the lower right corner. The toast hides automatically after its delay and updates state when hidden.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: {
                    mode: 'solid',
                    theme: 'primary',
                    onClick: () => show.$val = true,
                    _: 'Show live toast',
                } },
                { [Toast.Container]: { class: 'position-fixed bottom-0 end-0 p-3', _: [
                    show.val ? { [Toast]: {
                        id: 'liveToast',
                        show: true,
                        autohide: true,
                        delay: 5000,
                        onHidden: () => show.$val = false,
                        _: [
                            toastHeader({ time: '11 mins ago' }),
                            toastBody('Hello, world! This is a toast message.'),
                        ],
                    } } : null,
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toast} from "@xso/ui";

                function ToastLiveExample() {
                    const show = this.state(false);
                    this.view(() => [
                        { [Button]: {
                            mode: 'solid',
                            theme: 'primary',
                            onClick: () => show.$val = true,
                            _: 'Show live toast',
                        } },
                        { [Toast.Container]: { class: 'position-fixed bottom-0 end-0 p-3', _: [
                            show.val ? { [Toast]: {
                                id: 'liveToast',
                                show: true,
                                autohide: true,
                                delay: 5000,
                                onHidden: () => show.$val = false,
                                _: [
                                    { [Toast.Header]: { _: [
                                        // Placeholder, title, time, and Button.Close
                                        { [Button.Close]: { dismiss: 'toast' } },
                                    ] } },
                                    { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                                ],
                            } } : null,
                        ] } },
                    ]);
                }

                export default com(ToastLiveExample);
            `
        } },
    ]);
}

export default com(LiveExample);
