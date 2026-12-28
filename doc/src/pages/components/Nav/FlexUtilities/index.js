import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navLinks} from "../helpers";

const labels = ['Active', 'Longer nav link', 'Link', 'Disabled'];

function FlexUtilities() {
    this.view(() => [
        { h3: { _: 'Working with flex utilities' } },
        { p: { _: 'Use flexbox utilities through the class prop for responsive layouts. This nav stacks at the smallest breakpoint and switches to a horizontal, filled layout from the sm container breakpoint up.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: {
                    tag: 'nav',
                    pills: true,
                    class: 'flex-column sm:flex-row sm:d-flex',
                    _: navLinks(labels, { class: 'sm:flex-fill sm:text-center' }),
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavFlexUtilitiesExample() {
                    this.view(() => [
                        { [Nav]: {
                            tag: 'nav',
                            pills: true,
                            class: 'flex-column sm:flex-row sm:d-flex',
                            _: [
                                { [Nav.Link]: { href: '#', active: true, ariaCurrent: 'page', class: 'sm:flex-fill sm:text-center', _: 'Active' } },
                                { [Nav.Link]: { href: '#', class: 'sm:flex-fill sm:text-center', _: 'Longer nav link' } },
                                { [Nav.Link]: { href: '#', class: 'sm:flex-fill sm:text-center', _: 'Link' } },
                                { [Nav.Link]: { disabled: true, class: 'sm:flex-fill sm:text-center', _: 'Disabled' } },
                            ],
                        } },
                    ]);
                }

                export default com(NavFlexUtilitiesExample);
            `
        } },
    ]);
}

export default com(FlexUtilities);
