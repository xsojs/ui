import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {navButton, navItem} from "../helpers";

const tabs = [
    { id: 'navTabHome', label: 'Home', text: 'This is the Home tab pane. Click another tab above to switch panes.' },
    { id: 'navTabProfile', label: 'Profile', text: 'This is the Profile tab pane.' },
    { id: 'navTabContact', label: 'Contact', text: 'This is the Contact tab pane.' },
];

function TabPlugin() {
    this.view(() => [
        { h3: { _: 'Tab JavaScript plugin' } },
        { p: { _: 'Nav provides the tab styling, while the Tab component and Bootstrap Tab plugin handle switching panes. Set toggle to "tab" and target to the pane selector on each Nav.Link or Nav.Button, and render matching Tab.Pane elements inside Tab.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, id: 'navTabList', role: 'tablist', _: tabs.map((tab, index) => navItem(navButton(tab.label, {
                    id: `${tab.id}-tab`,
                    toggle: 'tab',
                    target: `#${tab.id}`,
                    role: 'tab',
                    ariaControls: tab.id,
                    ariaSelected: index === 0,
                    active: index === 0,
                }))) } },
                { [Tab]: { id: 'navTabContent', _: tabs.map((tab, index) => ({
                    [Tab.Pane]: {
                        id: tab.id,
                        active: index === 0,
                        ariaLabelledBy: `${tab.id}-tab`,
                        _: { p: { _: tab.text } },
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function NavTabsPluginExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, id: 'navTabList', role: 'tablist', _: [
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'navTabHome-tab',
                                toggle: 'tab',
                                target: '#navTabHome',
                                role: 'tab',
                                ariaControls: 'navTabHome',
                                ariaSelected: true,
                                active: true,
                                _: 'Home',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'navTabProfile-tab',
                                toggle: 'tab',
                                target: '#navTabProfile',
                                role: 'tab',
                                ariaControls: 'navTabProfile',
                                ariaSelected: false,
                                _: 'Profile',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'navTabContact-tab',
                                toggle: 'tab',
                                target: '#navTabContact',
                                role: 'tab',
                                ariaControls: 'navTabContact',
                                ariaSelected: false,
                                _: 'Contact',
                            } } } },
                        ] } },
                        { [Tab]: { id: 'navTabContent', _: [
                            { [Tab.Pane]: {
                                id: 'navTabHome',
                                active: true,
                                ariaLabelledBy: 'navTabHome-tab',
                                _: { p: { _: 'This is the Home tab pane.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'navTabProfile',
                                ariaLabelledBy: 'navTabProfile-tab',
                                _: { p: { _: 'This is the Profile tab pane.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'navTabContact',
                                ariaLabelledBy: 'navTabContact-tab',
                                _: { p: { _: 'This is the Contact tab pane.' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(NavTabsPluginExample);
            `
        } },
    ]);
}

export default com(TabPlugin);
