import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";
import {placeholder} from "../helpers";

function MediaImages() {
    this.view(() => [
        { h3: { _: 'Images' } },
        { h4: { _: 'Image caps' } },
        { p: { _: 'Place an image at the top or bottom of a card using Card.Image with position top or bottom.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { class: 'mb-3', _: [
                    { [Card.Image]: { position: 'top', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                    { [Card.Body]: { _: [
                        { [H4]: { _: 'Card title' } },
                        { p: { _: 'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.' } },
                        { p: { _: { small: { class: 'fg-2', _: 'Last updated 3 mins ago' } } } },
                    ] } },
                ] } },
                { [Card]: { _: [
                    { [Card.Body]: { _: [
                        { [H4]: { _: 'Card title' } },
                        { p: { _: 'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.' } },
                        { p: { _: { small: { class: 'fg-2', _: 'Last updated 3 mins ago' } } } },
                    ] } },
                    { [Card.Image]: { position: 'bottom', src: placeholder(640, 360, 'Image cap'), alt: 'Image cap' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardImageCapsExample() {
                    this.view(() => [
                        { [Card]: { _: [
                            { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } },
                        ] } },
                        { [Card]: { _: [
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } },
                            { [Card.Image]: { position: 'bottom', src: 'image.jpg', alt: 'Image cap' } },
                        ] } },
                    ]);
                }

                export default com(CardImageCapsExample);
            `
        } },
        { h4: { _: 'Image overlays' } },
        { p: { _: 'Use Card.ImgOverlay to turn an image into a card background and overlay text on top of it.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { theme: 'inverse', _: [
                    { [Card.Image]: { src: placeholder(800, 432, 'Card image'), alt: 'Card image' } },
                    { [Card.ImgOverlay]: { _: [
                        { [H4]: { _: 'Card title' } },
                        { p: { _: 'This is a wider card with supporting text below as a natural lead-in to additional content. This content is a little bit longer.' } },
                        { p: { _: { small: { _: 'Last updated 3 mins ago' } } } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardImageOverlayExample() {
                    this.view(() => [
                        { [Card]: { theme: 'inverse', _: [
                            { [Card.Image]: { src: 'image.jpg', alt: 'Card image' } },
                            { [Card.ImgOverlay]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'This is a wider card...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardImageOverlayExample);
            `
        } },
        { p: { _: 'Content should not be larger than the image height; otherwise it displays outside the image.' } },
    ]);
}

export default com(MediaImages);
