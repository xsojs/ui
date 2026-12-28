import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function Flush() {
    this.view(() => [
        { h3: { _: 'Flush' } },
        { p: { _: 'Set flush to true to add .accordion-flush and render the accordion edge-to-edge with its parent.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-1 p-2', _: [
                    { [Accordion]: { flush: true, _: exampleItems('accordionFlushExample', false) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function FlushAccordionExample() {
                    this.view(() => [
                        { [Accordion]: { flush: true, _: [
                            { [Accordion.Item]: { name: 'accordionFlushExample', _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'Flush accordion content.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(FlushAccordionExample);
            `
        } },
    ]);
}

export default com(Flush);
