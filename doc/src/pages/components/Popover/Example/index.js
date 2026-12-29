import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Click the button to show and close a popover. Place Button inside Popover and provide title and content props.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    title: 'Popover title',
                    content: 'And here’s some amazing content. It’s very engaging. Right?',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'primary',
                        _: 'Toggle popover',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverExample() {
                    this.view(() => [
                        { [Popover]: {
                            title: 'Popover title',
                            content: 'And here’s some amazing content. It’s very engaging. Right?',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                _: 'Toggle popover',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverExample);
            `
        } },
    ]);
}

export default com(Example);
