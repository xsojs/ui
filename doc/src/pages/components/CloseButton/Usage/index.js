import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert, Button} from "@xso/ui";

function Usage() {
    this.view(() => [
        { h3: { _: 'Usage' } },
        { p: { _: 'Button.Close supports tag, href, disabled, dark, theme, dismiss, ariaLabel, title, class, style, and click events. Use dismiss to add a matching data-bs-dismiss attribute, and tag a with href for a link close button.' } },
        { p: { _: 'Place Button.Close inside Alert or another dismissible component and set dismiss to the matching Bootstrap dismiss target.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    theme: 'warning',
                    _: [
                        { p: { _: 'A simple warning alert with a custom close button.' } },
                        { [Button.Close]: {
                            class: 'ms-auto',
                            dismiss: 'alert',
                            ariaLabel: 'Close alert',
                        } },
                    ],
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert, Button} from "@xso/ui";

                function AlertCloseButtonExample() {
                    this.view(() => [
                        { [Alert]: {
                            theme: 'warning',
                            _: [
                                { p: { _: 'A simple warning alert with a custom close button.' } },
                                { [Button.Close]: {
                                    class: 'ms-auto',
                                    dismiss: 'alert',
                                    ariaLabel: 'Close alert',
                                } },
                            ],
                        } },
                    ]);
                }

                export default com(AlertCloseButtonExample);
            `
        } },
    ]);
}

export default com(Usage);
