import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function Small() {
    this.view(() => [
        { h3: { _: 'Small' } },
        { p: { _: 'Set small to true to add .accordion-sm for tighter padding, smaller radius, and smaller font size.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { small: true, _: exampleItems('accordionSmall') } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function SmallAccordionExample() {
                    this.view(() => [
                        { [Accordion]: { small: true, _: [
                            { [Accordion.Item]: { name: 'accordionSmall', open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'A more compact accordion body.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(SmallAccordionExample);
            `
        } },
    ]);
}

export default com(Small);
