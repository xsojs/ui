import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Dark() {
    this.view(() => [
        { h3: { _: 'Dark variant' } },
        { p: { _: 'Add data-bs-theme="dark" to a parent element to invert close buttons inside it. Set dark to true on Button.Close to add data-bs-theme="dark" directly, or use theme to set another data-bs-theme value. Close buttons also adapt automatically in dark color modes.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-flex align-items-center gap-3 p-3 rounded bg-body',
                    'data-bs-theme': 'dark',
                    _: [
                        { [Button.Close]: {} },
                        { [Button.Close]: { disabled: true } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function DarkCloseButtonExample() {
                    this.view(() => [
                        { div: {
                            class: 'd-flex align-items-center gap-3 p-3 rounded bg-body',
                            'data-bs-theme': 'dark',
                            _: [
                                { [Button.Close]: {} },
                                { [Button.Close]: { disabled: true } },
                            ],
                        } },
                    ]);
                }

                export default com(DarkCloseButtonExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    class: 'd-inline-flex align-items-center gap-3 p-3 rounded',
                    style: { backgroundColor: '#212529' },
                    _: [
                        { [Button.Close]: { dark: true } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function DarkCloseButtonPropExample() {
                    this.view(() => [
                        { [Button.Close]: { dark: true } },
                    ]);
                }

                export default com(DarkCloseButtonPropExample);
            `
        } },
    ]);
}

export default com(Dark);
