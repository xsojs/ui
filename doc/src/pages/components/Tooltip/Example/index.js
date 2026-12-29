import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Hover or focus the button to show a tooltip above it. Place Button inside Tooltip and set title to the tooltip content.' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    title: 'Tooltip on top',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        _: 'Example tooltip',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            title: 'Tooltip on top',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                _: 'Example tooltip',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipExample);
            `
        } },
    ]);
}

export default com(Example);
