import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, Row, Col, H4} from "@xso/ui";

function cardBody() {
    return { [Card.Body]: { _: [
        { [H4]: { _: 'Card title' } },
        { p: { _: 'With supporting text below as a natural lead-in to additional content.' } },
        { a: { href: '#', class: 'btn-solid theme-primary', _: 'Go somewhere' } },
    ] } };
}

function Width() {
    this.view(() => [
        { h3: { _: 'Width' } },
        { p: { _: 'Cards fill their parent width by default. Control width with the grid, sizing utilities, or custom styles.' } },
        { h4: { _: 'Grid' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { _: [
                    { [Col]: { sm: 6, class: 'mb-3 sm:mb-0', _: { [Card]: { _: cardBody() } } } },
                    { [Col]: { sm: 6, _: { [Card]: { _: cardBody() } } } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Row, Col, H4} from "@xso/ui";

                function CardGridWidthExample() {
                    this.view(() => [
                        { [Row]: { _: [
                            { [Col]: { sm: 6, _: { [Card]: { _: { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'With supporting text...' } },
                            ] } } } } } },
                            { [Col]: { sm: 6, _: { [Card]: { _: { [Card.Body]: { _: [
                                { [H4]: { _: 'Card title' } },
                                { p: { _: 'With supporting text...' } },
                            ] } } } } } },
                        ] } },
                    ]);
                }

                export default com(CardGridWidthExample);
            `
        } },
        { h4: { _: 'Utilities' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { class: 'w-75 mb-3', _: cardBody() } },
                { [Card]: { class: 'w-50', _: cardBody() } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardUtilitiesWidthExample() {
                    this.view(() => [
                        { [Card]: { class: 'w-75 mb-3', _: { [Card.Body]: { _: [
                            { [H4]: { _: 'Card title' } },
                            { p: { _: 'With supporting text...' } },
                        ] } } } },
                        { [Card]: { class: 'w-50', _: { [Card.Body]: { _: [
                            { [H4]: { _: 'Card title' } },
                            { p: { _: 'With supporting text...' } },
                        ] } } } },
                    ]);
                }

                export default com(CardUtilitiesWidthExample);
            `
        } },
        { h4: { _: 'Custom CSS' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { style: { width: '18rem' }, _: cardBody() } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, H4} from "@xso/ui";

                function CardCustomWidthExample() {
                    this.view(() => [
                        { [Card]: { style: { width: '18rem' }, _: { [Card.Body]: { _: [
                            { [H4]: { _: 'Card title' } },
                            { p: { _: 'With supporting text...' } },
                        ] } } } },
                    ]);
                }

                export default com(CardCustomWidthExample);
            `
        } },
    ]);
}

export default com(Width);
