import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {H5, ListGroup} from "@xso/ui";

function contentItem({ active = false, muted = false } = {}) {
    return { [ListGroup.Link]: {
        href: '#',
        active,
        ariaCurrent: active ? true : false,
        _: [
            { div: { class: 'd-flex w-100 justify-content-between', _: [
                { [H5]: { class: 'mb-1', _: 'List group item heading' } },
                { small: { class: muted ? 'fg-2' : '', _: '3 days ago' } },
            ] } },
            { p: { class: 'mb-1', _: 'Some placeholder content in a paragraph.' } },
            { small: { class: muted ? 'fg-2' : '', _: 'And some muted small print.' } },
        ],
    } };
}

function CustomContent() {
    this.view(() => [
        { h3: { _: 'Custom content' } },
        { p: { _: 'Place nearly any HTML or XSO component inside list group items, including linked items, with the help of flexbox utilities.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: [
                    contentItem({ active: true }),
                    contentItem({ muted: true }),
                    contentItem({ muted: true }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {H5, ListGroup} from "@xso/ui";

                function ListGroupCustomContentExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Link]: { href: '#', active: true, ariaCurrent: true, _: [
                                { div: { class: 'd-flex w-100 justify-content-between', _: [
                                    { [H5]: { class: 'mb-1', _: 'List group item heading' } },
                                    { small: { _: '3 days ago' } },
                                ] } },
                                { p: { class: 'mb-1', _: 'Some placeholder content in a paragraph.' } },
                                { small: { _: 'And some muted small print.' } },
                            ] } },
                            { [ListGroup.Link]: { href: '#', _: [
                                { div: { class: 'd-flex w-100 justify-content-between', _: [
                                    { [H5]: { class: 'mb-1', _: 'List group item heading' } },
                                    { small: { class: 'fg-2', _: '3 days ago' } },
                                ] } },
                                { p: { class: 'mb-1', _: 'Some placeholder content in a paragraph.' } },
                                { small: { class: 'fg-2', _: 'And some muted small print.' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ListGroupCustomContentExample);
            `
        } },
    ]);
}

export default com(CustomContent);
