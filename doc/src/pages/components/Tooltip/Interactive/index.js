import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function Interactive() {
    this.view(() => [
        { h3: { _: 'Interactive tooltips' } },
        { p: { _: 'Move the pointer onto the tooltip to reach interactive content such as a link. The tooltip stays open while the pointer is over the trigger or the tooltip, and hides when the pointer leaves both or when Escape is pressed. This helps satisfy WCAG 1.4.13 “Content on Hover or Focus”.' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    html: true,
                    title: "Read the <a href='https://getbootstrap.com/'>full docs</a> for more.",
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        _: 'Hover, then move onto the tip',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipInteractiveExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            html: true,
                            title: "Read the <a href='https://getbootstrap.com/'>full docs</a> for more.",
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                _: 'Hover, then move onto the tip',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipInteractiveExample);
            `
        } },
    ]);
}

export default com(Interactive);
