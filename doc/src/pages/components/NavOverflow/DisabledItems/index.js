import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

const labels = ['Active', 'Link', 'Another link', 'Disabled', 'More content', 'Even more', 'Settings', 'Help'];

function DisabledItems() {
    this.view(() => [
        { h3: { _: 'With disabled items' } },
        { p: { _: 'Active and disabled states are preserved when items move into the overflow menu. Disabled items stay disabled in the More menu.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: navItems(labels, (label, index) => {
                        if (index === 0) {
                            return { active: true };
                        }
                        if (index === 3) {
                            return { disabled: true };
                        }
                        return {};
                    }) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavOverflowDisabledExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Another link' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'More content' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Even more' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowDisabledExample);
            `
        } },
    ]);
}

export default com(DisabledItems);
