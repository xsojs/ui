import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {ListGroup} from "@xso/ui";
import {linkItems, buttonItems} from "../helpers";

function LinksAndButtons() {
    this.view(() => [
        { h3: { _: 'Links and buttons' } },
        { p: { _: 'Use ListGroup.Link or ListGroup.Button to create actionable list group items with hover, disabled, and active states. These components add .list-group-item-action; do not use standard Button classes for list group items.' } },
        { h4: { _: 'Links' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: linkItems([
                    'The current link item',
                    'A second link item',
                    'A third link item',
                    'A fourth link item',
                    'A disabled link item',
                ], (label, index) => {
                    if (index === 0) {
                        return { active: true, ariaCurrent: true };
                    }
                    if (index === 4) {
                        return { disabled: true };
                    }
                    return {};
                }) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ListGroupLinksExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Link]: { href: '#', active: true, ariaCurrent: true, _: 'The current link item' } },
                            { [ListGroup.Link]: { href: '#', _: 'A second link item' } },
                            { [ListGroup.Link]: { href: '#', _: 'A third link item' } },
                            { [ListGroup.Link]: { href: '#', _: 'A fourth link item' } },
                            { [ListGroup.Link]: { href: '#', disabled: true, _: 'A disabled link item' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupLinksExample);
            `
        } },
        { h4: { _: 'Buttons' } },
        { [ExampleBlock]: {
            example: [
                { [ListGroup]: { _: buttonItems([
                    'The current button',
                    'A second button item',
                    'A third button item',
                    'A fourth button item',
                    'A disabled button item',
                ], (label, index) => {
                    if (index === 0) {
                        return { active: true, ariaCurrent: true };
                    }
                    if (index === 4) {
                        return { disabled: true };
                    }
                    return {};
                }) } },
            ],
            code: `
                import com from "@xso/com";

                import {ListGroup} from "@xso/ui";

                function ListGroupButtonsExample() {
                    this.view(() => [
                        { [ListGroup]: { _: [
                            { [ListGroup.Button]: { active: true, ariaCurrent: true, _: 'The current button' } },
                            { [ListGroup.Button]: { _: 'A second button item' } },
                            { [ListGroup.Button]: { _: 'A third button item' } },
                            { [ListGroup.Button]: { _: 'A fourth button item' } },
                            { [ListGroup.Button]: { disabled: true, _: 'A disabled button item' } },
                        ] } },
                    ]);
                }

                export default com(ListGroupButtonsExample);
            `
        } },
        { p: { _: 'Disabled links receive the disabled class and aria-disabled="true". Disabled buttons use the native disabled attribute.' } },
    ]);
}

export default com(LinksAndButtons);
