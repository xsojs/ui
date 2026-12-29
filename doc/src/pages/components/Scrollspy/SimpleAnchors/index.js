import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Col, H4, Row, Scrollspy} from "@xso/ui";
import {scrollPaneStyle, scrollSections} from "../helpers";

const sections = [
    { id: 'simple-list-item-1', title: 'Item 1' },
    { id: 'simple-list-item-2', title: 'Item 2' },
    { id: 'simple-list-item-3', title: 'Item 3' },
    { id: 'simple-list-item-4', title: 'Item 4' },
    { id: 'simple-list-item-5', title: 'Item 5' },
];

function SimpleAnchors() {
    this.view(() => [
        { h3: { _: 'Simple anchors' } },
        { p: { _: 'Scrollspy is not limited to Nav and ListGroup components. It works with any anchor elements whose href matches a section id inside the spied container.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { _: [
                    { [Col]: { span: 4, _: [
                        { div: { id: 'simple-list-example', class: 'd-flex flex-column gap-2 text-center', _: sections.map(({ id, title }) => ({
                            a: { class: 'p-1 rounded', href: `#${id}`, _: title },
                        })) } },
                    ] } },
                    { [Col]: { span: 8, _: [
                        { [Scrollspy]: {
                            target: '#simple-list-example',
                            smoothScroll: true,
                            style: scrollPaneStyle,
                            _: scrollSections(sections),
                        } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Col, H4, Row, Scrollspy} from "@xso/ui";

                function ScrollspySimpleAnchorsExample() {
                    this.view(() => [
                        { [Row]: { _: [
                            { [Col]: { span: 4, _: [
                                { div: { id: 'simple-list-example', class: 'd-flex flex-column gap-2 text-center', _: [
                                    { a: { class: 'p-1 rounded', href: '#simple-list-item-1', _: 'Item 1' } },
                                    { a: { class: 'p-1 rounded', href: '#simple-list-item-2', _: 'Item 2' } },
                                    { a: { class: 'p-1 rounded', href: '#simple-list-item-3', _: 'Item 3' } },
                                    { a: { class: 'p-1 rounded', href: '#simple-list-item-4', _: 'Item 4' } },
                                    { a: { class: 'p-1 rounded', href: '#simple-list-item-5', _: 'Item 5' } },
                                ] } },
                            ] } },
                            { [Col]: { span: 8, _: [
                                { [Scrollspy]: {
                                    target: '#simple-list-example',
                                    smoothScroll: true,
                                    style: { height: '240px', overflowY: 'auto', position: 'relative' },
                                    _: [
                                        { [H4]: { id: 'simple-list-item-1', _: 'Item 1' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'simple-list-item-2', _: 'Item 2' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'simple-list-item-3', _: 'Item 3' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'simple-list-item-4', _: 'Item 4' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'simple-list-item-5', _: 'Item 5' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ScrollspySimpleAnchorsExample);
            `
        } },
    ]);
}

export default com(SimpleAnchors);
