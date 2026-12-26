import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Base() {
    this.view(() => [
        { h3: { _: 'Base class' } },
        { p: { _: 'Use Button without a mode to render Bootstrap’s base .btn class, which provides the shared button structure, padding, and alignment.' } },
        { [ExampleBlock]: {
            example: [
                { [Button]: { _: 'Base class' } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function ButtonExample() {
                    this.view(() => [
                        { [Button]: { _: 'Base class' } },
                    ]);
                }

                export default com(ButtonExample);
            `
        } },
        { p: { _: 'Use the base class as a starting point, or combine mode and theme to apply one of Bootstrap’s button variants.' } },
    ]);
}

export default com(Base);
