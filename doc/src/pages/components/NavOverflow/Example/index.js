import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {defaultLabels, navItems} from "../helpers";

function Example() {
    this.view(() => [
        { h3: { _: 'Example' } },
        { p: { _: 'Wrap Nav in Nav.Overflow. When items do not fit the wrapper, they automatically move into a More menu. Resize the container or viewport to see items collapse and expand.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { pills: true, _: navItems(defaultLabels, (label, index) => (
                        index === 0 ? { active: true } : {}
                    )) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavOverflowExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { active: true, ariaCurrent: 'page', _: 'Home' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Dashboard' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Products' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Services' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Analytics' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Reports' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Settings' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Help' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowExample);
            `
        } },
    ]);
}

export default com(Example);
