import com from '@xso/com';
import ExampleBlock from "../../../../../components/ExampleBlock/index.js";
import {Card, Blockquote} from "@xso/ui";

function HeaderFooter() {
    this.view(() => [
        { h4: { _: 'Header and footer' } },
        { p: { _: 'Add Card.Header and Card.Footer to add header and footer sections with background and border styling.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { _: [
                    { [Card.Header]: { _: 'Featured' } },
                    { [Card.Body]: { _: [
                        { h5: { class: 'card-title', _: 'Special title treatment' } },
                        { p: { _: 'With supporting text below as a natural lead-in to additional content.' } },
                        { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardHeaderExample() {
                    this.view(() => [
                        { [Card]: { _: [
                            { [Card.Header]: { _: 'Featured' } },
                            { [Card.Body]: { _: [
                                { h5: { class: 'card-title', _: 'Special title treatment' } },
                                { p: { _: 'With supporting text...' } },
                                { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardHeaderExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { _: [
                    { [Card.Header]: { tag: 'h5', _: 'Featured' } },
                    { [Card.Body]: { _: [
                        { h5: { class: 'card-title', _: 'Special title treatment' } },
                        { p: { _: 'With supporting text below as a natural lead-in to additional content.' } },
                        { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CardHeaderHeadingExample() {
                    this.view(() => [
                        { [Card]: { _: [
                            { [Card.Header]: { tag: 'h5', _: 'Featured' } },
                            { [Card.Body]: { _: [
                                { h5: { class: 'card-title', _: 'Special title treatment' } },
                                { p: { _: 'With supporting text...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardHeaderHeadingExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { _: { [Card.Body]: { _: { [Blockquote]: {
                    footer: ['Someone famous in ', { cite: { title: 'Source Title', _: 'Source Title' } }],
                    _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                } } } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Blockquote} from "@xso/ui";

                function QuoteCardExample() {
                    this.view(() => [
                        { [Card]: { _: { [Card.Body]: { _: { [Blockquote]: {
                            footer: [
                                'Someone famous in ',
                                { cite: { title: 'Source Title', _: 'Source Title' } },
                            ],
                            _: { p: { _: 'A well-known quote, contained in a blockquote element.' } },
                        } } } } } },
                    ]);
                }

                export default com(QuoteCardExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { class: 'text-center', _: [
                    { [Card.Header]: { _: 'Featured' } },
                    { [Card.Body]: { _: [
                        { h5: { class: 'card-title', _: 'Special title treatment' } },
                        { p: { _: 'With supporting text below as a natural lead-in to additional content.' } },
                        { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                    ] } },
                    { [Card.Footer]: { class: 'fg-3', _: '2 days ago' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card} from "@xso/ui";

                function CenteredCardExample() {
                    this.view(() => [
                        { [Card]: { class: 'text-center', _: [
                            { [Card.Header]: { _: 'Featured' } },
                            { [Card.Body]: { _: [
                                { h5: { class: 'card-title', _: 'Special title treatment' } },
                                { p: { _: 'With supporting text...' } },
                                { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                            ] } },
                            { [Card.Footer]: { class: 'fg-3', _: '2 days ago' } },
                        ] } },
                    ]);
                }

                export default com(CenteredCardExample);
            `
        } },
    ]);
}

export default com(HeaderFooter);
