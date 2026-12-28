import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {ListGroup} from "@xso/ui";
import {themeColors} from "../helpers";

function variantItems() {
    return [
        { [ListGroup.Item]: { _: 'A simple default list group item' } },
        ...themeColors.map(({ theme, label }) => ({
            [ListGroup.Item]: {
                theme,
                _: `A simple ${label.toLowerCase()} list group item`,
            },
        })),
    ];
}

function variantLinks() {
    return [
        { [ListGroup.Link]: { href: '#', _: 'A simple default list group item' } },
        ...themeColors.map(({ theme, label }) => ({
            [ListGroup.Link]: {
                href: '#',
                theme,
                _: `A simple ${label.toLowerCase()} list group item`,
            },
        })),
    ];
}

function Variants() {
    this.view(() => [
        { h3: { _: 'Variants' } },
        { p: { _: 'Set theme on ListGroup.Item to style list items with a contextual background and color.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: variantItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ListGroupVariantsExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: { _: 'A simple default list group item' } },
                            { [ListGroup.Item]: { theme: 'primary', _: 'A simple primary list group item' } },
                            { [ListGroup.Item]: { theme: 'success', _: 'A simple success list group item' } },
                            { [ListGroup.Item]: { theme: 'danger', _: 'A simple danger list group item' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupVariantsExample);
            `
        } },
        { h4: { _: 'For links and buttons' } },
        { p: { _: 'Contextual themes also work with ListGroup.Link and ListGroup.Button, including hover and active states.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: variantLinks() } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ListGroupLinkVariantsExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Link]: { href: '#', _: 'A simple default list group item' } },
                            { [ListGroup.Link]: { href: '#', theme: 'primary', _: 'A simple primary list group item' } },
                            { [ListGroup.Link]: { href: '#', theme: 'success', _: 'A simple success list group item' } },
                            { [ListGroup.Link]: { href: '#', theme: 'danger', _: 'A simple danger list group item' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupLinkVariantsExample);
            `
        } },
        { p: { _: 'Color is visual only. Make sure each item’s meaning is clear from its text or other content.' } },
    ]);
}

export default com(Variants);
