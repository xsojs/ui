import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Badge, ListGroup} from "@xso/ui";

const badgeItems = [
    { label: 'A list item', count: '14' },
    { label: 'A second list item', count: '2' },
    { label: 'A third list item', count: '1' },
];

function WithBadges() {
    this.view(() => [
        { h3: { _: 'With badges' } },
        { p: { _: 'Place a Badge inside a ListGroup.Item and use flex utilities to show unread counts, activity, and more.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: badgeItems.map(({ label, count }) => ({
                    [ListGroup.Item]: {
                        class: 'd-flex justify-content-between align-items-center',
                        _: [
                            label,
                            { [Badge]: { theme: 'primary', _: count } },
                        ],
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Badge, ListGroup} from "@xso/ui";

                function ListGroupBadgesExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Item]: {
                                class: 'd-flex justify-content-between align-items-center',
                                _: [
                                    'A list item',
                                    { [Badge]: { theme: 'primary', _: '14' } },
                                ],
                            } },
                            { [ListGroup.Item]: {
                                class: 'd-flex justify-content-between align-items-center',
                                _: [
                                    'A second list item',
                                    { [Badge]: { theme: 'primary', _: '2' } },
                                ],
                            } },
                        ] } },
                    ]);
                }

                export default com(ListGroupBadgesExample);
            `
        } },
    ]);
}

export default com(WithBadges);
