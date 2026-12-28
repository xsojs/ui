import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems, navLinks} from "../helpers";

const labels = ['Active', 'Much longer nav link', 'Link', 'Disabled'];

function FillJustify() {
    this.view(() => [
        { h3: { _: 'Fill and justify' } },
        { p: { _: 'Set fill to true to proportionately fill all available width with nav items. Set justified to true to make every item the same width.' } },
        { h4: { _: 'Fill' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, fill: true, _: navItems(labels) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavFillExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, fill: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Much longer nav link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavFillExample);
            `
        } },
        { p: { _: 'With tag: "nav", omit Nav.Item because only Nav.Link is required for styling.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tag: 'nav', pills: true, fill: true, _: navLinks(labels) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavFillElementExample() {
                    this.view(() => [
                        { [Nav]: { tag: 'nav', pills: true, fill: true, _: [
                            { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } },
                            { [Nav.Link]: { href: '#', _: 'Much longer nav link' } },
                            { [Nav.Link]: { href: '#', _: 'Link' } },
                            { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                        ] } },
                    ]);
                }

                export default com(NavFillElementExample);
            `
        } },
        { h4: { _: 'Justified' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, justified: true, _: navItems(labels) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavJustifiedExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, justified: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Much longer nav link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Link' } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: { disabled: true, _: 'Disabled' } } } },
                        ] } },
                    ]);
                }

                export default com(NavJustifiedExample);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tag: 'nav', pills: true, justified: true, _: navLinks(labels) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavJustifiedElementExample() {
                    this.view(() => [
                        { [Nav]: { tag: 'nav', pills: true, justified: true, _: [
                            { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Active' } },
                            { [Nav.Link]: { href: '#', _: 'Much longer nav link' } },
                            { [Nav.Link]: { href: '#', _: 'Link' } },
                            { [Nav.Link]: { disabled: true, _: 'Disabled' } },
                        ] } },
                    ]);
                }

                export default com(NavJustifiedElementExample);
            `
        } },
    ]);
}

export default com(FillJustify);
