import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion} from "@xso/ui";
import {exampleItems} from "../helpers";

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme on Accordion to apply a contextual theme color to open items.' } },
        { [ExampleBlock]: {
            example: [
                { [Accordion]: { theme: 'primary', _: exampleItems('accordionExampleTheme') } },
            ],
            code: `
                import com from "@xso/com";

                import {Accordion} from "@xso/ui";

                function AccordionThemeExample() {
                    this.view(() => [
                        { [Accordion]: { theme: 'primary', _: [
                            { [Accordion.Item]: { name: 'accordionExampleTheme', open: true, _: [
                                { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                { [Accordion.Body]: { _: 'This is the first item’s accordion body.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(AccordionThemeExample);
            `
        } },
    ]);
}

export default com(Variants);
