import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Col, H4, ListGroup, Row, Scrollspy} from "@xso/ui";
import {scrollPaneStyle, scrollSections} from "../helpers";

const sections = [
    { id: 'list-item-1', title: 'Item 1' },
    { id: 'list-item-2', title: 'Item 2' },
    { id: 'list-item-3', title: 'Item 3' },
    { id: 'list-item-4', title: 'Item 4' },
];

function ListGroupExample() {
    this.view(() => [
        { h3: { _: 'List group' } },
        { p: { _: 'Scrollspy also works with ListGroup. Link items become active as their target sections scroll into view.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { _: [
                    { [Col]: { span: 4, _: [
                        { [ListGroup]: { tag: 'div', id: 'list-example', _: sections.map(({ id, title }) => ({
                            [ListGroup.Link]: { href: `#${id}`, _: title },
                        })) } },
                    ] } },
                    { [Col]: { span: 8, _: [
                        { [Scrollspy]: {
                            target: '#list-example',
                            smoothScroll: true,
                            style: scrollPaneStyle,
                            _: scrollSections(sections),
                        } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Col, H4, ListGroup, Row, Scrollspy} from "@xso/ui";

                function ScrollspyListGroupExample() {
                    this.view(() => [
                        { [Row]: { _: [
                            { [Col]: { span: 4, _: [
                                { [ListGroup]: { tag: 'div', id: 'list-example', _: [
                                    { [ListGroup.Link]: { href: '#list-item-1', _: 'Item 1' } },
                                    { [ListGroup.Link]: { href: '#list-item-2', _: 'Item 2' } },
                                    { [ListGroup.Link]: { href: '#list-item-3', _: 'Item 3' } },
                                    { [ListGroup.Link]: { href: '#list-item-4', _: 'Item 4' } },
                                ] } },
                            ] } },
                            { [Col]: { span: 8, _: [
                                { [Scrollspy]: {
                                    target: '#list-example',
                                    smoothScroll: true,
                                    style: { height: '240px', overflowY: 'auto', position: 'relative' },
                                    _: [
                                        { [H4]: { id: 'list-item-1', _: 'Item 1' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'list-item-2', _: 'Item 2' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'list-item-3', _: 'Item 3' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                        { [H4]: { id: 'list-item-4', _: 'Item 4' } },
                                        { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                    ],
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ScrollspyListGroupExample);
            `
        } },
    ]);
}

export default com(ListGroupExample);
