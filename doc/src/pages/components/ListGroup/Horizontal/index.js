import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {ListGroup} from "@xso/ui";
import {items} from "../helpers";

const shortLabels = ['An item', 'A second item', 'A third item'];

function Horizontal() {
    this.view(() => [
        { h3: { _: 'Horizontal' } },
        { p: { _: 'Set horizontal to true to change the layout of list group items from vertical to horizontal across all container sizes. Set horizontal to a breakpoint name such as sm, md, lg, xl, or 2xl to make the list group horizontal from that container width up. Horizontal list groups cannot be combined with flush.' } },
        { h4: { _: 'Default' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { horizontal: true, _: items(shortLabels) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function HorizontalListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { horizontal: true, _: [
                            { [ListGroup.Item]: { _: 'An item' } },
                            { [ListGroup.Item]: { _: 'A second item' } },
                            { [ListGroup.Item]: { _: 'A third item' } },
                        ] } },
                    ]);
                }

                export default com(HorizontalListGroupExample);
            `
        } },
        { h4: { _: 'Responsive' } },
        { p: { _: 'Responsive horizontal variants use container queries. Wrap the list group in a parent with the contains-inline utility so it switches layout at the container width instead of the viewport width.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'contains-inline', _: [
                    { [ListGroup]: { horizontal: 'md', _: items(shortLabels) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ResponsiveHorizontalListGroupExample() {
                    this.view(() => [
                        { div: { class: 'contains-inline', _: [
                            { [ListGroup]: { horizontal: 'md', _: [
                                { [ListGroup.Item]: { _: 'An item' } },
                                { [ListGroup.Item]: { _: 'A second item' } },
                                { [ListGroup.Item]: { _: 'A third item' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(ResponsiveHorizontalListGroupExample);
            `
        } },
        { h4: { _: 'Equal width' } },
        { p: { _: 'Set class to flex-fill on each ListGroup.Item to make horizontal items share the available width equally.' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { horizontal: true, _: items(shortLabels, { class: 'flex-fill' }) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function EqualWidthListGroupExample() {
                    this.view(() => [
                        { [ListGroup]: { horizontal: true, _: [
                            { [ListGroup.Item]: { class: 'flex-fill', _: 'An item' } },
                            { [ListGroup.Item]: { class: 'flex-fill', _: 'A second item' } },
                            { [ListGroup.Item]: { class: 'flex-fill', _: 'A third item' } },
                        ] } },
                    ]);
                }

                export default com(EqualWidthListGroupExample);
            `
        } },
    ]);
}

export default com(Horizontal);
