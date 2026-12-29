import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {simpleToast} from "../helpers";

function Accessibility() {
    this.view(() => [
        { h3: { _: 'Accessibility' } },
        { p: { _: 'Toasts are brief interruptions. Wrap toast containers in an aria-live region and choose role and aria-live values appropriate for the message importance.' } },
        { ul: { _: [
            { li: { _: 'Toast defaults role to "alert", ariaLive to "assertive", and ariaAtomic to true. For less urgent updates, use role: "status" and ariaLive: "polite".' } },
            { li: { _: 'The live region must be present in the markup before a toast is generated or updated. Wrap Toast.Container or toast wrappers in an element with aria-live="polite" and aria-atomic="true".' } },
            { li: { _: 'Toasts do not receive focus and may hide automatically. Do not use toasts as the only way to present information users need to act on. For validation errors or task-critical guidance, use Alert instead.' } },
            { li: { _: 'When autohide is false, include a close button so users can dismiss the toast. Button.Close with dismiss set to "toast" dismisses it.' } },
            { li: { _: 'Avoid focusable controls in autohiding toasts. If actions are required, set autohide to false and provide enough time to read the content.' } },
            { li: { _: 'Set delay long enough for users to read updates, and remember that mouse or keyboard interaction pauses the autohide timer.' } },
        ] } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-1 p-3 rounded', _: [
                    simpleToast({
                        role: 'status',
                        ariaLive: 'polite',
                        ariaAtomic: true,
                        autohide: false,
                        text: 'This is a polite status toast with a close button.',
                    }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Toast} from "@xso/ui";

                function ToastPoliteExample() {
                    this.view(() => [
                        { [Toast]: {
                            role: 'status',
                            ariaLive: 'polite',
                            ariaAtomic: true,
                            autohide: false,
                            show: true,
                            _: [
                                { [Toast.Header]: { _: [
                                    { strong: { class: 'me-auto', _: 'Bootstrap' } },
                                    { [Button.Close]: { dismiss: 'toast' } },
                                ] } },
                                { [Toast.Body]: { _: 'This is a polite status toast with a close button.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ToastPoliteExample);
            `
        } },
    ]);
}

export default com(Accessibility);
