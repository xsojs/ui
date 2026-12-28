import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navLink, navItem} from "../helpers";

const middleLabels = ['Products', 'Services', 'About', 'Blog', 'Careers', 'Partners', 'Resources'];

function keepItem(label, props = {}) {
    return navItem(navLink(label, props), { keep: true });
}

function KeepItems() {
    this.view(() => [
        { h3: { _: 'Keep items visible' } },
        { p: { _: 'Set keep to true on Nav.Item to add .nav-overflow-keep. Kept items never move to the overflow menu, which is useful for high-priority links or action buttons.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: [
                        keepItem('Home', { active: true }),
                        ...middleLabels.map((label) => ({ [Nav.Item]: { _: navLink(label) } })),
                        keepItem('Contact'),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavOverflowKeepExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { keep: true, _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Services' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'About' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Blog' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Careers' } } } },
                                { [Nav.Item]: { keep: true, _: { [Nav.Link]: { href: '#', _: 'Contact' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowKeepExample);
            `
        } },
    ]);
}

export default com(KeepItems);
