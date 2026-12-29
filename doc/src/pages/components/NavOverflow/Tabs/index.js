import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navItems} from "../helpers";

const labels = ['Overview', 'Details', 'History', 'Activity', 'Comments', 'Attachments', 'Related', 'Files', 'Members', 'Settings'];

function Tabs() {
    this.view(() => [
        { h3: { _: 'With tabs' } },
        { p: { _: 'Nav.Overflow works with tabbed navigation from Nav. Items that do not fit move into the More menu while tabs stay styled as tabs.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav.Overflow]: { style: { maxWidth: '520px' }, _: [
                    { [Nav]: { tabs: true, _: navItems(labels, (label, index) => (
                        index === 0 ? { active: true } : {}
                    )) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavOverflowTabsExample() {
                    this.view(() => [
                        { [Nav.Overflow]: { _: [
                            { [Nav]: { tabs: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { active: true, ariaCurrent: 'page', _: 'Overview' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Details' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'History' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Activity' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Comments' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Attachments' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { _: 'Related' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(NavOverflowTabsExample);
            `
        } },
    ]);
}

export default com(Tabs);
