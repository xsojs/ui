import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Items with the same name form an exclusive accordion. Set open on an Accordion.Item to expand it by default.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { _: exampleItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function AccordionExample() {
                    this.view(() => [
                        { [Accordion]: { _: [
                            { [Accordion.Item]: { name: 'accordionExample', open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'This is the first item’s accordion body.' } },
                            ] } },
                            { [Accordion.Item]: { name: 'accordionExample', _: [
                                { [Accordion.Header]: { _: 'Accordion Item #2' } },
                                { [Accordion.Body]: { _: 'This is the second item’s accordion body.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(AccordionExample);
            `
        } },
        { p: { _: 'Accordion.Header adds the default chevron icon automatically. Set icon to false to omit it, or pass a custom icon object.' } },
    ]);
}

export default com(Example);
