import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button} from "@xso/ui";

function Disabled() {
    this.view(() => [
        { h3: { _: 'Disabled state' } },
        { p: { _: 'Set disabled to true to disable Button.Close. Disabled close buttons reduce opacity and ignore pointer events and user selection.' } },
        { [ExampleBlock]: {
            example: [
                { [Button.Close]: { disabled: true } },
            ],
            code: `
                import com from "@xso/com";

                import {Button} from "@xso/ui";

                function DisabledCloseButtonExample() {
                    this.view(() => [
                        { [Button.Close]: { disabled: true } },
                    ]);
                }

                export default com(DisabledCloseButtonExample);
            `
        } },
    ]);
}

export default com(Disabled);
