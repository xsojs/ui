import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function DisabledElements() {
    this.view(() => [
        { h3: { _: 'Disabled elements' } },
        { p: { _: 'Disabled elements are not interactive and cannot trigger tooltips. Wrap a disabled Button in Tooltip with tabindex set to 0 so the wrapper is keyboard-focusable, and use trigger: "hover focus" so the tooltip appears as immediate feedback.' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    tabindex: 0,
                    trigger: 'hover focus',
                    title: 'Disabled tooltip',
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

                import {Button, Tooltip} from "@xso/ui";

                function TooltipDisabledExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            tabindex: 0,
                            trigger: 'hover focus',
                            title: 'Disabled tooltip',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                disabled: true,
                                _: 'Disabled button',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipDisabledExample);
            `
        } },
    ]);
}

export default com(DisabledElements);
