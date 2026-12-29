import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function CustomContainer() {
    this.view(() => [
        { h3: { _: 'Custom container' } },
        { p: { _: 'Set container to a selector or element when parent styles interfere with the popover. Use container: "body" for common layouts, or a selector inside a Dialog such as ".dialog-body" so focus-trapped interactive content remains reachable.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    container: 'body',
                    title: 'Popover title',
                    content: 'This popover is appended to the body element.',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Toggle popover',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverContainerExample() {
                    this.view(() => [
                        { [Popover]: {
                            container: 'body',
                            title: 'Popover title',
                            content: 'This popover is appended to the body element.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Toggle popover',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverContainerExample);
            `
        } },
    ]);
}

export default com(CustomContainer);
