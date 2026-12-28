import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Use Button.Close to render a .btn-close button. The icon is rendered with a CSS mask-image and inherits the button color, so no inline SVG is required. The default aria-label is "Close"; set ariaLabel when the action needs more context.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Close]: {} },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function CloseButtonExample() {
                    this.view(() => [
                        { [Button.Close]: {} },
                    ]);
                }

                export default com(CloseButtonExample);
            `
        } },
        { p: { _: 'Always keep an accessible label for screen readers. Use ariaLabel to customize it, for example when several close buttons appear on the same page.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Close]: { ariaLabel: 'Dismiss notification' } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function CloseButtonLabelExample() {
                    this.view(() => [
                        { [Button.Close]: { ariaLabel: 'Dismiss notification' } },
                    ]);
                }

                export default com(CloseButtonLabelExample);
            `
        } },
    ]);
}

export default com(Example);
