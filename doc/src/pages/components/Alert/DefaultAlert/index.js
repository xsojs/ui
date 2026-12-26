import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Alert} from "@xso/ui";

function DefaultAlert() {
    this.view(() => [
        { h3: { _: 'Default alert' } },
        { p: { _: 'Use Alert without a theme to render a neutral alert. Alert is a flex container and can hold text, links, headings, and other content.' } },
        { [ExampleBlock]: {
            example: [
                { [Alert]: {
                    _: { p: { _: 'A simple alert—check it out!' } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Alert} from "@xso/ui";

                function AlertExample() {
                    this.view(() => [
                        { [Alert]: {
                            _: { p: { _: 'A simple alert—check it out!' } },
                        } },
                    ]);
                }

                export default com(AlertExample);
            `
        } },
    ]);
}

export default com(DefaultAlert);
