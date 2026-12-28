import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

const labels = ['Home', 'Features', 'Pricing', 'FAQs', 'About', 'Contact', 'Blog', 'Careers', 'Support', 'Legal'];

function Underline() {
    this.view(() => [
        { h3: { _: 'With underline' } },
        { p: { _: 'Set underline on Nav to use underlined navigation inside Nav.Overflow.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { underline: true, _: navItems(labels, (label, index) => (
                        index === 0 ? { active: true } : {}
                    )) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavOverflowUnderlineExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { underline: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Features' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Pricing' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'FAQs' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'About' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#', _: 'Contact' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowUnderlineExample);
            `
        } },
    ]);
}

export default com(Underline);
