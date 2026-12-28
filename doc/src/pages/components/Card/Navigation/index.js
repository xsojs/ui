import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Card, Nav, H5} from "@xso/ui";

function nav(props = {}) {
    return { [Nav]: {
        ...props,
        _: [
            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'true', _: 'Active' } } } },
            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', disabled: true, _: 'Disabled' } } } },
        ],
    } };
}

function body() {
    return { [Card.Body]: { _: [
        { [H5]: { _: 'Special title treatment' } },
        { p: { _: 'With supporting text below as a natural lead-in to additional content.' } },
        { a: { href: '#', class: 'btn-solid theme-primary mx-auto', _: 'Go somewhere' } },
    ] } };
}

function Navigation() {
    this.view(() => [
        { h3: { _: 'Navigation' } },
        { p: { _: 'Use Nav with tabs or pills inside Card.Header and add card-header-tabs for tab styling.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { class: 'text-center', _: [
                    { [Card.Header]: { _: nav({ tabs: true, class: 'card-header-tabs' }) } },
                    body(),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Nav, H5} from "@xso/ui";

                function CardTabsExample() {
                    this.view(() => [
                        { [Card]: { class: 'text-center', _: [
                            { [Card.Header]: { _: { [Nav]: { tabs: true, class: 'card-header-tabs', _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, _: 'Active' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', disabled: true, _: 'Disabled' } } } },
                            ] } } } },
                            { [Card.Body]: { _: [
                                { [H5]: { _: 'Special title treatment' } },
                                { p: { _: 'With supporting text...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardTabsExample);
            `
        } },
        { p: { _: 'Navigation also works with nav-pills.' } },
        { [ExampleBlock]: {
            example: [
                { [Card]: { class: 'text-center', _: [
                    { [Card.Header]: { _: nav({ pills: true }) } },
                    body(),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Card, Nav, H5} from "@xso/ui";

                function CardPillsExample() {
                    this.view(() => [
                        { [Card]: { class: 'text-center', _: [
                            { [Card.Header]: { _: { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, _: 'Active' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', disabled: true, _: 'Disabled' } } } },
                            ] } } } },
                            { [Card.Body]: { _: [
                                { [H5]: { _: 'Special title treatment' } },
                                { p: { _: 'With supporting text...' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CardPillsExample);
            `
        } },
    ]);
}

export default com(Navigation);
