import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabItem, tabPane} from "../helpers";

function NavTab() {
    this.view(() => [
        { h3: { _: 'Nav tab' } },
        { p: { _: 'Use Nav with tabs and trigger buttons with toggle: "tab" and a target pane selector. Render matching Tab.Pane elements inside Tab.' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { tabs: true, id: 'myTab', role: 'tablist', _: [
                    tabItem('Home', { id: 'home-tab', target: '#home-tab-pane', active: true }),
                    tabItem('Profile', { id: 'profile-tab', target: '#profile-tab-pane' }),
                    tabItem('Contact', { id: 'contact-tab', target: '#contact-tab-pane' }),
                    tabItem('Disabled', { id: 'disabled-tab', target: '#disabled-tab-pane', disabled: true }),
                ] } },
                { [Tab]: { id: 'myTabContent', _: [
                    tabPane('Home', { id: 'home-tab-pane', active: true }),
                    tabPane('Profile', { id: 'profile-tab-pane' }),
                    tabPane('Contact', { id: 'contact-tab-pane' }),
                    tabPane('Disabled', { id: 'disabled-tab-pane' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabNavExample() {
                    this.view(() => [
                        { [Nav]: { tabs: true, id: 'myTab', role: 'tablist', _: [
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'home-tab',
                                toggle: 'tab',
                                target: '#home-tab-pane',
                                role: 'tab',
                                ariaControls: 'home-tab-pane',
                                ariaSelected: true,
                                active: true,
                                _: 'Home',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'profile-tab',
                                toggle: 'tab',
                                target: '#profile-tab-pane',
                                role: 'tab',
                                ariaControls: 'profile-tab-pane',
                                ariaSelected: false,
                                _: 'Profile',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'contact-tab',
                                toggle: 'tab',
                                target: '#contact-tab-pane',
                                role: 'tab',
                                ariaControls: 'contact-tab-pane',
                                ariaSelected: false,
                                _: 'Contact',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'disabled-tab',
                                toggle: 'tab',
                                target: '#disabled-tab-pane',
                                role: 'tab',
                                ariaControls: 'disabled-tab-pane',
                                ariaSelected: false,
                                disabled: true,
                                _: 'Disabled',
                            } } } },
                        ] } },
                        { [Tab]: { id: 'myTabContent', _: [
                            { [Tab.Pane]: {
                                id: 'home-tab-pane',
                                active: true,
                                ariaLabelledBy: 'home-tab',
                                _: { p: { _: 'This is some placeholder content the Home tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'profile-tab-pane',
                                ariaLabelledBy: 'profile-tab',
                                _: { p: { _: 'This is some placeholder content the Profile tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'contact-tab-pane',
                                ariaLabelledBy: 'contact-tab',
                                _: { p: { _: 'This is some placeholder content the Contact tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'disabled-tab-pane',
                                ariaLabelledBy: 'disabled-tab',
                                _: { p: { _: 'This is some placeholder content the Disabled tab’s associated content.' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(TabNavExample);
            `
        } },
    ]);
}

export default com(NavTab);
