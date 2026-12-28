import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";

function TitlesLinks() {
    this.view(() => [
        { h4: { _: 'Titles, text, and links' } },
        { p: { _: 'Card.Body arranges its children in a column with a consistent gap. Use headings, paragraphs, and links directly inside it.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { maxWidth: '320px' }, _: [
                    { [Card.Body]: { _: [
                        { [H4]: { _: 'Example card title' } },
                        { [Card.Subtitle]: { class: 'fg-3', _: 'With a card subtitle' } },
                        { p: { _: 'Some quick example text to build on the card title and make up the bulk of the card’s content.' } },
                        { a: { href: '#', _: 'Card link' } },
                        { a: { href: '#', _: 'Another link' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardContentExample() {
                    this.view(() => [
                        { [Card]: { style: { maxWidth: '320px' }, _: [
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Example card title' } },
                                { [Card.Subtitle]: { class: 'fg-3', _: 'With a card subtitle' } },
                                { p: { _: 'Some quick example text...' } },
                                { a: { href: '#', _: 'Card link' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardContentExample);
            `
        } },
    ]);
}

export default com(TitlesLinks);
