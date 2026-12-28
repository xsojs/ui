import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {ListGroup} from "@xso/ui";
import {items} from "../helpers";

function Basic() {
    this.view(() => [
        { h3: { _: 'Basic example' } },
        { p: { _: 'Create a basic list group with ListGroup and ListGroup.Item children. Add or remove options from the examples below as needed.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: items() } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { _: 'An item' } },
                            { [ListGroup.Item]: { _: 'A second item' } },
                            { [ListGroup.Item]: { _: 'A third item' } },
                            { [ListGroup.Item]: { _: 'A fourth item' } },
                            { [ListGroup.Item]: { _: 'And a fifth one' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupExample);
            `
        } },
    ]);
}

export default com(Basic);
