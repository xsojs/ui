import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function AlwaysOpen() {
    this.view(() => [
        { h3: { _: 'Always open' } },
        { p: { _: 'Omit name from each Accordion.Item to let multiple items stay open at the same time.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { _: exampleItems(null) } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function AlwaysOpenExample() {
                    this.view(() => [
                        { [Accordion]: { _: [
                            { [Accordion.Item]: { open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'This item is open by default.' } },
                            ] } },
                            { [Accordion.Item]: { _: [
                                { [Accordion.Header]: { _: 'Accordion Item #2' } },
                                { [Accordion.Body]: { _: 'This item opens independently.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(AlwaysOpenExample);
            `
        } },
    ]);
}

export default com(AlwaysOpen);
