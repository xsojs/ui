import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

function Underline() {
    this.view(() => [
        { h3: { _: 'Underline' } },
        { p: { _: 'Set underline to true to add nav-underline for an underlined active indicator.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { underline: true, _: navItems() } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavUnderlineExample() {
                    this.view(() => [
                        { [Nav]: { underline: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavUnderlineExample);
            `
        } },
    ]);
}

export default com(Underline);
