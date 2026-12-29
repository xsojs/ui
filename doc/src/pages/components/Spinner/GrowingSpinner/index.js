import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Spinner} from "@xso/ui";

function GrowingSpinner() {
    this.view(() => [
        { h3: { _: 'Growing spinner' } },
        { p: { _: 'Set type to "grow" or grow to true to use the growing spinner instead of the rotating border spinner.' } },
        { [ExampleBlock]: {
            example: [
                { [Spinner]: { type: 'grow' } },
            ],
            code: `
                import com from "@xso/com";

                import {Spinner} from "@xso/ui";

                function SpinnerGrowExample() {
                    this.view(() => [
                        { [Spinner]: { type: 'grow' } },
                    ]);
                }

                export default com(SpinnerGrowExample);
            `
        } },
    ]);
}

export default com(GrowingSpinner);
