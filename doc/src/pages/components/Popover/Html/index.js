import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function Html() {
    this.view(() => [
        { h3: { _: 'HTML content' } },
        { p: { _: 'Set html to true to render HTML in title and content. Only use HTML content from trusted sources; content is sanitized by default before insertion.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    html: true,
                    title: '<strong>Popover title</strong>',
                    content: 'And here’s some <em>amazing</em> content. It’s very engaging. Right?',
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

                function PopoverHtmlExample() {
                    this.view(() => [
                        { [Popover]: {
                            html: true,
                            title: '<strong>Popover title</strong>',
                            content: 'And here’s some <em>amazing</em> content. It’s very engaging. Right?',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'primary',
                                _: 'Toggle popover',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverHtmlExample);
            `
        } },
    ]);
}

export default com(Html);
