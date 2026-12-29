import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Placeholder, Toast} from "@xso/ui";

function Basic() {
    this.view(() => [
        { h3: { _: 'Basic' } },
        { p: { _: 'A toast recommends a header and body for extensible structure. This static preview sets show to true and autohide to false so it stays visible.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-1 p-3 rounded', _: [
                    { [Toast]: {
                        show: true,
                        autohide: false,
                        _: [
                            { [Toast.Header]: { _: [
                                { [Placeholder]: { width: 20, height: 20, background: '#007aff', class: 'rounded me-2' } },
                                { strong: { class: 'me-auto', _: 'Bootstrap' } },
                                { small: { _: '11 mins ago' } },
                                { [Button.Close]: { dismiss: 'toast' } },
                            ] } },
                            { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                        ],
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Placeholder, Toast} from "@xso/ui";

                function ToastBasicExample() {
                    this.view(() => [
                        { [Toast]: {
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
                                { [Toast.Body]: { _: 'Hello, world! This is a toast message.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastBasicExample);
            `
        } },
    ]);
}

export default com(Basic);
