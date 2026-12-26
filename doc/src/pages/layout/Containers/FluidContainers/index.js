import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container} from "@xso/ui";

function FluidContainers() {
    this.view(() => [
        { h3: { _: 'Fluid containers' } },
        { p: { _: 'Set fluid to true to render .container-fluid for a full-width container at every breakpoint.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: { fluid: true, class: 'border p-2', _: 'Fluid container' } },
            ],
            code: `
                import com from "@xso/com";

                import {Container} from "@xso/ui";

                function ContainerExample() {
                    this.view(() => [
                        { [Container]: { fluid: true, class: 'border p-2', _: 'Fluid container' } },
                    ]);
                }

                export default com(ContainerExample);
            `
        } },
    ]);
}

export default com(FluidContainers);
