import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";
import {placeholder} from "../../helpers";

function groupCard(text, withFooter = false) {
    return { [Card]: { _: [
        { [Card.Image]: { position: 'top', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
        { [Card.Body]: { _: [
            { [H4]: { _: 'Card title' } },
            { p: { _: text } },
            ...(!withFooter ? [{ p: { _: { small: { class: 'fg-2', _: 'Last updated 3 mins ago' } } } }] : []),
        ] } },
        ...(withFooter ? [{ [Card.Footer]: { _: { small: { class: 'fg-2', _: 'Last updated 3 mins ago' } } } }] : []),
    ] } };
}

function CardGroups() {
    this.view(() => [
        { h4: { _: 'Card groups' } },
        { p: { _: 'Use Card.Group inside a contains-inline container to render cards as one attached element with equal width and height at the sm breakpoint and up.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'contains-inline', _: [
                    { [Card.Group]: { _: [
                        groupCard('This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.'),
                        groupCard('This card has supporting text below as a natural lead-in to additional content.'),
                        groupCard('This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.'),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardGroupExample() {
                    this.view(() => [
                        { div: { class: 'contains-inline', _: [
                            { [Card.Group]: { _: [
                                { [Card]: { _: [
                                    { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                                    { [Card.Body]: { _: [
                                        { [H4]: { _: 'Card title' } },
                                        { p: { _: 'This is a wider card...' } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardGroupExample);
            `
        } },
        { p: { _: 'Card group footers align automatically.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'contains-inline', _: [
                    { [Card.Group]: { _: [
                        groupCard('This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.', true),
                        groupCard('This card has supporting text below as a natural lead-in to additional content.', true),
                        groupCard('This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show that equal height action.', true),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardGroupFooterExample() {
                    this.view(() => [
                        { div: { class: 'contains-inline', _: [
                            { [Card.Group]: { _: [
                                { [Card]: { _: [
                                    { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                                    { [Card.Body]: { _: [
                                        { [H4]: { _: 'Card title' } },
                                        { p: { _: 'This is a wider card...' } },
                                    ] } },
                                    { [Card.Footer]: { _: 'Last updated 3 mins ago' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardGroupFooterExample);
            `
        } },
    ]);
}

export default com(CardGroups);
