import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {ListGroup} from "@xso/ui";
import {items} from "../helpers";

function Active() {
    this.view(() => [
        { h3: { _: 'Active items' } },
        { p: { _: 'Set active to true on a ListGroup.Item to indicate the current selection. Set ariaCurrent to true or page for assistive technologies.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: items(undefined, (label, index) => (
                    index === 0 ? { active: true, ariaCurrent: true } : {}
                )) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ActiveListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { active: true, ariaCurrent: true, _: 'An active item' } },
                            { [ListGroup.Item]: { _: 'A second item' } },
                            { [ListGroup.Item]: { _: 'A third item' } },
                            { [ListGroup.Item]: { _: 'A fourth item' } },
                            { [ListGroup.Item]: { _: 'And a fifth one' } },
                        ] } },
                    ]);
                }

                export default com(ActiveListGroupExample);
            `
        } },
    ]);
}

export default com(Active);
