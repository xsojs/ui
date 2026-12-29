import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function Dismissible() {
    this.view(() => [
        { h3: { _: 'Dismiss on next click' } },
        { p: { _: 'Set trigger to "focus" to dismiss the popover on the next click outside it. Use an anchor rendered with Button with tag set to "a" and a focusable href, and set role to "button". Clicks and focus inside the popover itself do not dismiss it.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    trigger: 'focus',
                    title: 'Dismissible popover',
                    content: 'And here’s some amazing content. It’s very engaging. Right?',
                    _: { [Button]: {
                        tag: 'a',
                        href: 'javascript: void(0)',
                        role: 'button',
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Dismissible popover',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverDismissibleExample() {
                    this.view(() => [
                        { [Popover]: {
                            trigger: 'focus',
                            title: 'Dismissible popover',
                            content: 'And here’s some amazing content. It’s very engaging. Right?',
                            _: { [Button]: {
                                tag: 'a',
                                href: 'javascript: void(0)',
                                role: 'button',
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Dismissible popover',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverDismissibleExample);
            `
        } },
        { p: { _: 'A shown popover can also be dismissed by pressing Escape. Inside a Dialog, the first Escape closes the popover and a subsequent Escape closes the dialog.' } },
    ]);
}

export default com(Dismissible);
