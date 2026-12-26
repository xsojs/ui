import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";

function AdditionalContent() {
    this.view(() => [
        { h3: { _: 'Additional content' } },
        { p: { _: 'For simple vertical layouts, add flex-column and align-items-stretch classes to Alert.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    theme: 'success',
                    class: 'flex-column align-items-stretch',
                    _: [
                        { [Alert.Heading]: { class: 'mb-2', _: 'Well done!' } },
                        { p: { _: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.' } },
                        { hr: { class: 'my-3' } },
                        { p: { _: 'Whenever you need to, be sure to use margin utilities to keep things nice and tidy.' } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function AlertContentExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'success',
                            class: 'flex-column align-items-stretch',
                            _: [
                                { [Alert.Heading]: { class: 'mb-2', _: 'Well done!' } },
                                { p: { _: 'Aww yeah, you successfully read this important alert message...' } },
                                { hr: { class: 'my-3' } },
                                { p: { _: 'Whenever you need to, be sure to use margin utilities...' } },
                            ],
                        } },
                    ]);
                }

                export default com(AlertContentExample);
            `
        } },
        { p: { _: 'More complex layouts can combine additional HTML with a dismissible Alert.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    theme: 'warning',
                    dismissible: true,
                    _: { div: { class: 'pe-3', _: [
                        { [Alert.Heading]: { tag: 'h5', class: 'mb-2', _: 'More complex alert' } },
                        { p: { class: 'fs-sm mb-0', _: 'Aww yeah, you successfully read this important alert message. This example text is going to run a bit longer so that you can see how spacing within an alert works with this kind of content.' } },
                    ] } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function ComplexAlertExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'warning',
                            dismissible: true,
                            _: { div: { class: 'pe-3', _: [
                                { [Alert.Heading]: { tag: 'h5', class: 'mb-2', _: 'More complex alert' } },
                                { p: { class: 'fs-sm mb-0', _: 'Aww yeah, you successfully read this important alert message...' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(ComplexAlertExample);
            `
        } },
    ]);
}

export default com(AdditionalContent);
