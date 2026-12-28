import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";
import {placeholder} from "../helpers";

function body() {
    return { [Card.Body]: { _: [
        { [H4]: { _: 'Card title' } },
        { p: { _: 'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.' } },
        { p: { _: { small: { class: 'fg-2', _: 'Last updated 3 mins ago' } } } },
    ] } };
}

function CardRow() {
    this.view(() => [
        { h3: { _: 'Card row' } },
        { p: { _: 'Set row to true on Card to make it horizontal. Use Card.Image position start or end to place the image at the inline start or end.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { row: true, style: { maxWidth: '540px' }, _: [
                    { [Card.Image]: { position: 'start', src: placeholder(400, 250, 'Image'), alt: 'Image' } },
                    body(),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardRowExample() {
                    this.view(() => [
                        { [Card]: { row: true, style: { maxWidth: '540px' }, _: [
                            { [Card.Image]: { position: 'start', src: 'image.jpg', alt: 'Image' } },
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardRowExample);
            `
        } },
        { p: { _: 'Use position end to reverse the layout.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { row: true, style: { maxWidth: '540px' }, _: [
                    body(),
                    { [Card.Image]: { position: 'end', src: placeholder(400, 250, 'Image'), alt: 'Image' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardRowReverseExample() {
                    this.view(() => [
                        { [Card]: { row: true, style: { maxWidth: '540px' }, _: [
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } },
                            { [Card.Image]: { position: 'end', src: 'image.jpg', alt: 'Image' } },
                        ] } },
                    ]);
                }

                export default com(CardRowReverseExample);
            `
        } },
    ]);
}

export default com(CardRow);
