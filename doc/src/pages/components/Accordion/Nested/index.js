import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {item} from "../helpers";

function nestedAccordion() {
    return { [Accordion]: { class: 'mt-3', _: [
        item('Nested Item #1', 'This is the body of the first nested accordion item.', { name: 'accordionNestedInner', open: true }),
        item('Nested Item #2', 'This is the body of the second nested accordion item.', { name: 'accordionNestedInner' }),
        item('Nested Item #3', 'This is the body of the third nested accordion item.', { name: 'accordionNestedInner' }),
    ] } };
}

function Nested() {
    this.view(() => [
        { h3: { _: 'Nested' } },
        { p: { _: 'Place an Accordion inside an Accordion.Body to nest accordions. Use unique name values for each level.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { _: [
                    item('Accordion Item #1', [
                        { strong: { _: 'This is the first item’s accordion body.' } },
                        ' It contains a nested accordion below.',
                        nestedAccordion(),
                    ], { name: 'accordionNested', open: true }),
                    item('Accordion Item #2', 'This item does not contain a nested accordion.', { name: 'accordionNested' }),
                    item('Accordion Item #3', 'This item does not contain a nested accordion.', { name: 'accordionNested' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function NestedAccordionExample() {
                    this.view(() => [
                        { [Accordion]: { _: [
                            { [Accordion.Item]: { name: 'accordionNested', open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: [
                                    'This item contains a nested accordion.',
                                    { [Accordion]: { class: 'mt-3', _: [
                                        { [Accordion.Item]: { name: 'accordionNestedInner', open: true, _: [
                                            { [Accordion.Header]: { _: 'Nested Item #1' } },
                                            { [Accordion.Body]: { _: 'Nested accordion body.' } },
                                        ] } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NestedAccordionExample);
            `
        } },
    ]);
}

export default com(Nested);
