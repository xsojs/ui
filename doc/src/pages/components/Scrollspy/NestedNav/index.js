import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Col, H4, H5, Nav, Row, Scrollspy} from "@xso/ui";
import {scrollPaneStyle, scrollText} from "../helpers";

const nestedSections = [
    { id: 'item-1', title: 'Item 1', level: 'h4' },
    { id: 'item-1-1', title: 'Item 1-1', level: 'h5' },
    { id: 'item-1-2', title: 'Item 1-2', level: 'h5' },
    { id: 'item-2', title: 'Item 2', level: 'h4' },
    { id: 'item-3', title: 'Item 3', level: 'h4' },
    { id: 'item-3-1', title: 'Item 3-1', level: 'h5' },
    { id: 'item-3-2', title: 'Item 3-2', level: 'h5' },
];

function nestedContent() {
    return nestedSections.map(({ id, title, level }) => ({
        div: {
            id,
            _: [
                { [level === 'h4' ? H4 : H5]: { _: title } },
                { p: { _: scrollText } },
                { p: { _: 'Keep in mind that multiple visible scrollspy targets at the same time may cause issues.' } },
            ],
        },
    }));
}

function NestedNav() {
    this.view(() => [
        { h3: { _: 'Nested nav' } },
        { p: { _: 'Scrollspy works with nested Nav components. When a nested Nav.Link becomes active, its parent nav items also receive .active.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { _: [
                    { [Col]: { span: 4, _: [
                        { [Nav]: { tag: 'nav', id: 'navbar-example3', pills: true, class: 'h-100 flex-column align-items-stretch pe-4 border-end', _: [
                            { [Nav.Link]: { href: '#item-1', _: 'Item 1' } },
                            { [Nav]: { tag: 'nav', pills: true, class: 'flex-column', _: [
                                { [Nav.Link]: { href: '#item-1-1', class: 'ms-3 my-1', _: 'Item 1-1' } },
                                { [Nav.Link]: { href: '#item-1-2', class: 'ms-3 my-1', _: 'Item 1-2' } },
                            ] } },
                            { [Nav.Link]: { href: '#item-2', _: 'Item 2' } },
                            { [Nav.Link]: { href: '#item-3', _: 'Item 3' } },
                            { [Nav]: { tag: 'nav', pills: true, class: 'flex-column', _: [
                                { [Nav.Link]: { href: '#item-3-1', class: 'ms-3 my-1', _: 'Item 3-1' } },
                                { [Nav.Link]: { href: '#item-3-2', class: 'ms-3 my-1', _: 'Item 3-2' } },
                            ] } },
                        ] } },
                    ] } },
                    { [Col]: { span: 8, _: [
                        { [Scrollspy]: {
                            target: '#navbar-example3',
                            smoothScroll: true,
                            style: scrollPaneStyle,
                            _: nestedContent(),
                        } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Col, H4, H5, Nav, Row, Scrollspy} from "@xso/ui";

                function ScrollspyNestedNavExample() {
                    this.view(() => [
                        { [Row]: { _: [
                            { [Col]: { span: 4, _: [
                                { [Nav]: { tag: 'nav', id: 'navbar-example3', pills: true, class: 'h-100 flex-column align-items-stretch pe-4 border-end', _: [
                                    { [Nav.Link]: { href: '#item-1', _: 'Item 1' } },
                                    { [Nav]: { tag: 'nav', pills: true, class: 'flex-column', _: [
                                        { [Nav.Link]: { href: '#item-1-1', class: 'ms-3 my-1', _: 'Item 1-1' } },
                                        { [Nav.Link]: { href: '#item-1-2', class: 'ms-3 my-1', _: 'Item 1-2' } },
                                    ] } },
                                    { [Nav.Link]: { href: '#item-2', _: 'Item 2' } },
                                    { [Nav.Link]: { href: '#item-3', _: 'Item 3' } },
                                    { [Nav]: { tag: 'nav', pills: true, class: 'flex-column', _: [
                                        { [Nav.Link]: { href: '#item-3-1', class: 'ms-3 my-1', _: 'Item 3-1' } },
                                        { [Nav.Link]: { href: '#item-3-2', class: 'ms-3 my-1', _: 'Item 3-2' } },
                                    ] } },
                                ] } },
                            ] } },
                            { [Col]: { span: 8, _: [
                                { [Scrollspy]: {
                                    target: '#navbar-example3',
                                    smoothScroll: true,
                                    style: { height: '240px', overflowY: 'auto', position: 'relative' },
                                    _: [
                                        { div: { id: 'item-1', _: [
                                            { [H4]: { _: 'Item 1' } },
                                            { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        ] } },
                                        { div: { id: 'item-1-1', _: [
                                            { [H5]: { _: 'Item 1-1' } },
                                            { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        ] } },
                                        { div: { id: 'item-2', _: [
                                            { [H4]: { _: 'Item 2' } },
                                            { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        ] } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ScrollspyNestedNavExample);
            `
        } },
    ]);
}

export default com(NestedNav);
