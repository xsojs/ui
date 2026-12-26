import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container} from "@xso/ui";

function DefaultContainer() {
    this.view(() => [
        { h3: { _: 'Default container' } },
        { p: { _: 'Use Container without sizing props to render Bootstrap’s responsive, fixed-width .container.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: { class: 'border p-2', _: 'Default container' } },
            ],
            code: `
                import com from "@xso/com";

                import {Container} from "@xso/ui";

                function ContainerExample() {
                    this.view(() => [
                        { [Container]: { class: 'border p-2', _: 'Default container' } },
                    ]);
                }

                export default com(ContainerExample);
            `
        } },
    ]);
}

export default com(DefaultContainer);
