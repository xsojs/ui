import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, H4} from "@xso/ui";

function Translucent() {
    this.view(() => [
        { h3: { _: 'Translucent cards' } },
        { p: { _: 'Set translucent to true to add card-translucent with a translucent background and backdrop blur effect. Header and footer backgrounds adjust to match.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-black p-3', _: [
                    { [Card]: { translucent: true, style: { width: '18rem' }, _: [
                        { [Card.Body]: { _: [
                            { [H4]: { _: 'Translucent card' } },
                            { p: { _: 'This card has a translucent background with a backdrop blur effect.' } },
                            { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function TranslucentCardExample() {
                    this.view(() => [
                        { [Card]: { translucent: true, style: { width: '18rem' }, _: [
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Translucent card' } },
                                { p: { _: 'This card has a translucent background...' } },
                                { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(TranslucentCardExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'bg-black p-3', _: [
                    { [Card]: { translucent: true, style: { width: '18rem' }, _: [
                        { [Card.Header]: { _: 'Featured' } },
                        { [Card.Body]: { _: [
                            { [H4]: { _: 'Card with header' } },
                            { p: { _: 'Headers and footers are also made translucent to maintain a consistent look.' } },
                            { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                        ] } },
                        { [Card.Footer]: { class: 'fg-2', _: '2 days ago' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function TranslucentHeaderCardExample() {
                    this.view(() => [
                        { [Card]: { translucent: true, style: { width: '18rem' }, _: [
                            { [Card.Header]: { _: 'Featured' } },
                            { [Card.Body]: { _: [
                                { [H4]: { _: 'Card with header' } },
                                { p: { _: 'Headers and footers are also made translucent...' } },
                                { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
                            ] } },
                            { [Card.Footer]: { class: 'fg-2', _: '2 days ago' } },
                        ] } },
                    ]);
                }

                export default com(TranslucentHeaderCardExample);
            `
        } },
    ]);
}

export default com(Translucent);
