import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, Row, Col, H5} from "@xso/ui";
import {placeholder} from "../../helpers";

function gridCard({
    title = 'Card title',
    text = 'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.',
    image = false,
    footer = false,
    className = null,
} = {}) {
    return { [Card]: {
        ...(className ? { class: className } : {}),
        _: [
            ...(image ? [{ [Card.Image]: { position: 'top', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } }] : []),
            { [Card.Body]: { _: [
                { [H5]: { _: title } },
                { p: { _: text } },
            ] } },
            ...(footer ? [{ [Card.Footer]: { class: 'fg-2', _: 'Last updated 3 mins ago' } }] : []),
        ],
    } };
}

function GridCards() {
    this.view(() => [
        { h4: { _: 'Grid cards' } },
        { p: { _: 'Use Row with cols and gutters to lay out cards in a grid. Add h-100 to Card to equalize heights.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { cols: { default: 1, md: 2 }, gutters: 4, _: [
                    { [Col]: { _: gridCard() } },
                    { [Col]: { _: gridCard() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Row, Col, H5} from "@xso/ui";

                function GridCardsTwoExample() {
                    this.view(() => [
                        { [Row]: { cols: { default: 1, md: 2 }, gutters: 4, _: [
                            { [Col]: { _: { [Card]: { _: { [Card.Body]: { _: [
                                { [H5]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } } } } } },
                        ] } },
                    ]);
                }

                export default com(GridCardsTwoExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: gridCard() } },
                    { [Col]: { _: gridCard() } },
                    { [Col]: { _: gridCard() } },
                ] } },
            ],
            code: `
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: { [Card]: { _: { [Card.Body]: { _: [
                        { [H5]: { _: 'Card title' } },
                        { p: { _: 'This is a wider card...' } },
                    ] } } } } } },
                ] } }
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: gridCard({ className: 'h-100' }) } },
                    { [Col]: { _: gridCard({ className: 'h-100', text: 'This card has supporting text below as a natural lead-in to additional content.' }) } },
                    { [Col]: { _: gridCard({ className: 'h-100', text: 'This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show equal height.' }) } },
                ] } },
            ],
            code: `
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: { [Card]: { class: 'h-100', _: { [Card.Body]: { _: [
                        { [H5]: { _: 'Card title' } },
                        { p: { _: 'This is a wider card...' } },
                    ] } } } } } },
                ] } }
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: gridCard({ className: 'h-100', image: true, footer: true }) } },
                    { [Col]: { _: gridCard({ className: 'h-100', image: true, footer: true, text: 'This card has supporting text below as a natural lead-in to additional content.' }) } },
                    { [Col]: { _: gridCard({ className: 'h-100', image: true, footer: true, text: 'This is a wider card with supporting text below as a natural lead-in to additional content. This card has even longer content than the first to show equal height.' }) } },
                ] } },
            ],
            code: `
                { [Row]: { cols: { default: 1, md: 3 }, gutters: 4, _: [
                    { [Col]: { _: { [Card]: { class: 'h-100', _: [
                        { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                        { [Card.Body]: { _: [
                            { [H5]: { _: 'Card title' } },
                            { p: { _: 'This is a wider card...' } },
                        ] } },
                        { [Card.Footer]: { _: 'Last updated 3 mins ago' } },
                    ] } } } },
                ] } }
            `
        } },
    ]);
}

export default com(GridCards);
