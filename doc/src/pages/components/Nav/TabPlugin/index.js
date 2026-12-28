import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav} from "@xso/ui";
import {navLink, navItem} from "../helpers";

const tabs = [
    { id: 'navTabHome', label: 'Home', text: 'This is the Home tab pane. Click another tab above to switch panes.' },
    { id: 'navTabProfile', label: 'Profile', text: 'This is the Profile tab pane.' },
    { id: 'navTabContact', label: 'Contact', text: 'This is the Contact tab pane.' },
];

function TabPlugin() {
    this.view(() => [
        { h3: { _: 'Tab JavaScript plugin' } },
        { p: { _: 'Nav provides the tab styling, while the Bootstrap Tab plugin handles switching panes. Set toggle to "tab" and target to the pane selector on each Nav.Link or Nav.Button, and render matching .tab-pane elements inside .tab-content.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, _: tabs.map((tab, index) => navItem(navLink(tab.label, {
                    href: `#${tab.id}`,
                    toggle: 'tab',
                    target: `#${tab.id}`,
                    active: index === 0,
                    ariaCurrent: false,
                }))) } },
                { div: { class: 'tab-content mt-3', _: tabs.map((tab, index) => ({
                    div: {
                        id: tab.id,
                        class: index === 0 ? 'tab-pane active' : 'tab-pane',
                        _: { p: { _: tab.text } },
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav} from "@xso/ui";

                function NavTabsPluginExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, _: [
                            { [Nav.Item]: { _: { [Nav.Link]: {
                                href: '#navHome',
                                toggle: 'tab',
                                target: '#navHome',
                                active: true,
                                _: 'Home',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: {
                                href: '#navProfile',
                                toggle: 'tab',
                                target: '#navProfile',
                                _: 'Profile',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Link]: {
                                href: '#navContact',
                                toggle: 'tab',
                                target: '#navContact',
                                _: 'Contact',
                            } } } },
                        ] } },
                        { div: { class: 'tab-content mt-3', _: [
                            { div: { id: 'navHome', class: 'tab-pane active', _: { p: { _: 'This is the Home tab pane.' } } } },
                            { div: { id: 'navProfile', class: 'tab-pane', _: { p: { _: 'This is the Profile tab pane.' } } } },
                            { div: { id: 'navContact', class: 'tab-pane', _: { p: { _: 'This is the Contact tab pane.' } } } },
                        ] } },
                    ]);
                }

                export default com(NavTabsPluginExample);
            `
        } },
    ]);
}

export default com(TabPlugin);
