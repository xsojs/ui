import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, H5} from "@xso/ui";
import {placeholder} from "../../helpers";

function ContentImages() {
    this.view(() => [
        { h4: { _: 'Images' } },
        { p: { _: 'Place images anywhere in a card and style them as needed. Use position top or bottom on Card.Image to round the matching corners.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: [
                    { [Card.Body]: { _: [
                        { [Card.Image]: { src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                        { [H5]: { class: 'mt-2 mb-0', _: 'Image within the body' } },
                        { p: { class: 'fg-2', _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                        { small: { class: 'fg-3', _: 'Last updated 3 mins ago' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H5} from "@xso/ui";

                function CardImageBodyExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Card.Body]: { _: [
                                { [Card.Image]: { src: 'image.jpg', alt: 'Image cap' } },
                                { [H5]: { class: 'mt-2 mb-0', _: 'Image within the body' } },
                                { p: { _: 'Some quick example text...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardImageBodyExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex gap-3 flex-wrap', _: [
                    { [Card]: { style: { width: '18rem' }, _: [
                        { [Card.Image]: { position: 'top', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                        { [Card.Body]: { _: { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } } } },
                    ] } },
                    { [Card]: { style: { width: '18rem' }, _: [
                        { [Card.Body]: { _: { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } } } },
                        { [Card.Image]: { position: 'bottom', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardImagePositionExample() {
                    this.view(() => [
                        { div: { class: 'd-flex gap-3 flex-wrap', _: [
                            { [Card]: { style: { width: '18rem' }, _: [
                                { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                                { [Card.Body]: { _: { p: { _: 'Some quick example text...' } } } },
                            ] } },
                            { [Card]: { style: { width: '18rem' }, _: [
                                { [Card.Body]: { _: { p: { _: 'Some quick example text...' } } } },
                                { [Card.Image]: { position: 'bottom', src: 'image.jpg', alt: 'Image cap' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardImagePositionExample);
            `
        } },
    ]);
}

export default com(ContentImages);
