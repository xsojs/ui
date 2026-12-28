import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card} from "@xso/ui";

function listItems(labels = ['An item', 'A second item', 'A third item', 'A fourth item', 'And a fifth one']) {
    return labels.map((label) => ({ li: { class: 'list-group-item', _: label } }));
}

function ListGroups() {
    this.view(() => [
        { h4: { _: 'List groups' } },
        { p: { _: 'Create lists of content in a card by combining list-group and list-group-flush with Card and Card.Body.' } },
        { [ExampleBlock]: {
            example: [
                { ul: { class: 'list-group', _: listItems() } },
            ],
            code: `
                import com from "@xso/com";

                function ListGroupExample() {
                    this.view(() => [
                        { ul: { class: 'list-group', _: [
                            { li: { class: 'list-group-item', _: 'An item' } },
                            { li: { class: 'list-group-item', _: 'A second item' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: [
                    { [Card.Header]: { _: 'Featured' } },
                    { ul: { class: 'list-group list-group-flush', _: listItems() } },
                    { [Card.Body]: { _: [
                        { a: { href: '#', _: 'Card link' } },
                        { a: { href: '#', _: 'Another link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardListGroupExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Card.Header]: { _: 'Featured' } },
                            { ul: { class: 'list-group list-group-flush', _: [
                                { li: { class: 'list-group-item', _: 'An item' } },
                                { li: { class: 'list-group-item', _: 'A second item' } },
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
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: [
                    { ul: { class: 'list-group list-group-flush', _: listItems() } },
                    { [Card.Footer]: { _: 'Card footer' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardListGroupFooterExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { ul: { class: 'list-group list-group-flush', _: [
                                { li: { class: 'list-group-item', _: 'An item' } },
                                { li: { class: 'list-group-item', _: 'A second item' } },
                            ] } },
                            { [Card.Footer]: { _: 'Card footer' } },
                        ] } },
                    ]);
                }

                export default com(CardListGroupFooterExample);
            `
        } },
    ]);
}

export default com(ListGroups);
