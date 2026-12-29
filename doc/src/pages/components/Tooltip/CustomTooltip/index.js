import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function CustomTooltip() {
    this.view(() => [
        { h3: { _: 'Custom tooltip' } },
        { p: { _: 'Set customClass to add classes to the tooltip element when shown. Use a custom class to scope overrides of the tooltip CSS variables for a custom appearance.' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    placement: 'top',
                    container: 'body',
                    customClass: 'shadow-lg',
                    title: 'This top tooltip is themed via CSS variables.',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Custom tooltip',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipCustomExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            placement: 'top',
                            container: 'body',
                            customClass: 'shadow-lg',
                            title: 'This top tooltip is themed via CSS variables.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Custom tooltip',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipCustomExample);
            `
        } },
    ]);
}

export default com(CustomTooltip);
