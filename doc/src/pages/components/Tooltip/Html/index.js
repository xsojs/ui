import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function Html() {
    this.view(() => [
        { h3: { _: 'Custom HTML' } },
        { p: { _: 'Set html to true to render HTML in the tooltip title. Only use HTML content from trusted sources; content is sanitized by default before insertion.' } },
        { [ExampleBlock]: {
            example: [
                { [Tooltip]: {
                    html: true,
                    title: '<em>Tooltip</em> <u>with</u> <b>HTML</b>',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Tooltip with HTML',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipHtmlExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            html: true,
                            title: '<em>Tooltip</em> <u>with</u> <b>HTML</b>',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Tooltip with HTML',
                            } },
                        } },
                    ]);
                }

                export default com(TooltipHtmlExample);
            `
        } },
    ]);
}

export default com(Html);
