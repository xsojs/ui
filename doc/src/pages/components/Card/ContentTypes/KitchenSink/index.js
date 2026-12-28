import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, H5, H6} from "@xso/ui";
import {placeholder} from "../../helpers";

function KitchenSink() {
    this.view(() => [
        { h4: { _: 'Kitchen sink' } },
        { p: { _: 'Combine images, headers, subtitles, text, links, and footers in one card.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: [
                    { [Card.Image]: { position: 'top', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                    { [Card.Body]: { _: [
                        { [H5]: { _: 'Card title' } },
                        { [H6]: { class: 'mb-2 fg-3', _: 'Card subtitle' } },
                        { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                        { a: { href: '#', _: 'Card link' } },
                        { a: { href: '#', _: 'Another link' } },
                    ] } },
                    { [Card.Footer]: { _: [
                        { small: { class: 'fg-3', _: 'Last updated 3 mins ago' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H5, H6} from "@xso/ui";

                function KitchenSinkCardExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: [
                            { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                            { [Card.Body]: { _: [
                                { [H5]: { _: 'Card title' } },
                                { [H6]: { class: 'mb-2 fg-3', _: 'Card subtitle' } },
                                { p: { _: 'Some quick example text...' } },
                                { a: { href: '#', _: 'Card link' } },
                            ] } },
                            { [Card.Footer]: { _: { small: { class: 'fg-3', _: 'Last updated 3 mins ago' } } } },
                        ] } },
                    ]);
                }

                export default com(KitchenSinkCardExample);
            `
        } },
    ]);
}

export default com(KitchenSink);
