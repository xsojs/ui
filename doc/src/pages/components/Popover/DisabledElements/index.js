import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function DisabledElements() {
    this.view(() => [
        { h3: { _: 'Disabled elements' } },
        { p: { _: 'Disabled elements are not interactive and cannot trigger popovers. Wrap a disabled Button in Popover with tabindex: 0 so the wrapper is focusable, and use trigger: "hover focus" so the popover appears as immediate feedback.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    tabindex: 0,
                    trigger: 'hover focus',
                    content: 'Disabled popover',
                    class: 'rounded-3',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        disabled: true,
                        _: 'Disabled button',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverDisabledExample() {
                    this.view(() => [
                        { [Popover]: {
                            tabindex: 0,
                            trigger: 'hover focus',
                            content: 'Disabled popover',
                            class: 'rounded-3',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                disabled: true,
                                _: 'Disabled button',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverDisabledExample);
            `
        } },
    ]);
}

export default com(DisabledElements);
