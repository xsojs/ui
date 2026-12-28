import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, Button, H4} from "@xso/ui";
import {placeholder} from "../helpers";

function Examples() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Use Card with Card.Image, Card.Body, and Button components to build a content card. Cards have no fixed width and fill their parent container by default.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { maxWidth: '320px' }, _: [
                    { [Card.Image]: {
                        position: 'top',
                        src: placeholder(640, 360, 'Image cap'),
                        alt: 'Image cap',
                    } },
                    { [Card.Body]: { _: [
                        { [H4]: { _: 'Card title' } },
                        { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                        { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Go somewhere' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Button, H4} from "@xso/ui";

                function CardExample() {
                    this.view(() => [
                        { [Card]: { style: { maxWidth: '320px' }, _: [
                            { [Card.Image]: { position: 'top', src: 'image.jpg', alt: 'Image cap' } },
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'Some quick example text...' } },
                                { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Go somewhere' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardExample);
            `
        } },
    ]);
}

export default com(Examples);
