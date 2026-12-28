import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, ListGroup} from "@xso/ui";
import {items} from "../helpers";

function Flush() {
    this.view(() => [
        { h3: { _: 'Flush' } },
        { p: { _: 'Set flush to true to remove some borders and rounded corners so list group items render edge-to-edge inside a parent container such as Card.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { flush: true, _: items() } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function FlushListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { flush: true, _: [
                            { [ListGroup.Item]: { _: 'An item' } },
                            { [ListGroup.Item]: { _: 'A second item' } },
                            { [ListGroup.Item]: { _: 'A third item' } },
                            { [ListGroup.Item]: { _: 'A fourth item' } },
                            { [ListGroup.Item]: { _: 'And a fifth one' } },
                        ] } },
                    ]);
                }

                export default com(FlushListGroupExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: [
                    { [Card.Header]: { _: 'Featured' } },
                    { [ListGroup]: { flush: true, _: items(['An item', 'A second item', 'A third item']) } },
                    { [Card.Body]: { _: [
                        { a: { href: '#', _: 'Card link' } },
                        ' ',
                        { a: { href: '#', _: 'Another link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, ListGroup} from "@xso/ui";

                function CardListGroupExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Card.Header]: { _: 'Featured' } },
                            { [ListGroup]: { flush: true, _: [
                                { [ListGroup.Item]: { _: 'An item' } },
                                { [ListGroup.Item]: { _: 'A second item' } },
                                { [ListGroup.Item]: { _: 'A third item' } },
                            ] } },
                            { [Card.Body]: { _: [
                                { a: { href: '#', _: 'Card link' } },
                                { a: { href: '#', _: 'Another link' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardListGroupExample);
            `
        } },
    ]);
}

export default com(Flush);
