import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function Container() {
    this.view(() => [
        { h3: { _: 'Custom container' } },
        { p: { _: 'Set container to a selector or element when parent styles interfere with the tooltip, such as input groups, button groups, or overflow clipping. Use container: "body" for common layouts, or a selector inside a Dialog such as ".dialog-body".' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    container: 'body',
                    title: 'This tooltip is appended to the body element.',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Tooltip with body container',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipContainerExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            container: 'body',
                            title: 'This tooltip is appended to the body element.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Tooltip with body container',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipContainerExample);
            `
        } },
    ]);
}

export default com(Container);
