import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function Gap() {
    this.view(() => [
        { h3: { _: 'Gap' } },
        { p: { _: 'Set gap to true to add .accordion-gap and place space between separate rounded items.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { gap: true, _: exampleItems('accordionGapExample') } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function GapAccordionExample() {
                    this.view(() => [
                        { [Accordion]: { gap: true, _: [
                            { [Accordion.Item]: { name: 'accordionGapExample', open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'Gap accordion content.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(GapAccordionExample);
            `
        } },
    ]);
}

export default com(Gap);
