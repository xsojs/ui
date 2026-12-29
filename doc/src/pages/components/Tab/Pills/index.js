import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabItem, tabPane} from "../helpers";

function Pills() {
    this.view(() => [
        { h3: { _: 'Pills' } },
        { p: { _: 'The Tab plugin also works with Nav pills. Set pills to true on Nav and give the nav a role of "tablist".' } },
        { [ExampleBlock]: {
            example: [
                { [Nav]: { pills: true, id: 'pills-tab', role: 'tablist', _: [
                    tabItem('Home', { id: 'pills-home-tab', target: '#pills-home', active: true }),
                    tabItem('Profile', { id: 'pills-profile-tab', target: '#pills-profile' }),
                    tabItem('Contact', { id: 'pills-contact-tab', target: '#pills-contact' }),
                    tabItem('Disabled', { id: 'pills-disabled-tab', target: '#pills-disabled', disabled: true }),
                ] } },
                { [Tab]: { id: 'pills-tabContent', _: [
                    tabPane('Home', { id: 'pills-home', active: true, ariaLabelledBy: 'pills-home-tab' }),
                    tabPane('Profile', { id: 'pills-profile', ariaLabelledBy: 'pills-profile-tab' }),
                    tabPane('Contact', { id: 'pills-contact', ariaLabelledBy: 'pills-contact-tab' }),
                    tabPane('Disabled', { id: 'pills-disabled', ariaLabelledBy: 'pills-disabled-tab' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabPillsExample() {
                    this.view(() => [
                        { [Nav]: { pills: true, id: 'pills-tab', role: 'tablist', _: [
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'pills-home-tab',
                                toggle: 'tab',
                                target: '#pills-home',
                                role: 'tab',
                                ariaControls: 'pills-home',
                                ariaSelected: true,
                                active: true,
                                _: 'Home',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'pills-profile-tab',
                                toggle: 'tab',
                                target: '#pills-profile',
                                role: 'tab',
                                ariaControls: 'pills-profile',
                                ariaSelected: false,
                                _: 'Profile',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'pills-contact-tab',
                                toggle: 'tab',
                                target: '#pills-contact',
                                role: 'tab',
                                ariaControls: 'pills-contact',
                                ariaSelected: false,
                                _: 'Contact',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'pills-disabled-tab',
                                toggle: 'tab',
                                target: '#pills-disabled',
                                role: 'tab',
                                ariaControls: 'pills-disabled',
                                ariaSelected: false,
                                disabled: true,
                                _: 'Disabled',
                            } } } },
                        ] } },
                        { [Tab]: { id: 'pills-tabContent', _: [
                            { [Tab.Pane]: {
                                id: 'pills-home',
                                active: true,
                                ariaLabelledBy: 'pills-home-tab',
                                _: { p: { _: 'This is some placeholder content the Home tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'pills-profile',
                                ariaLabelledBy: 'pills-profile-tab',
                                _: { p: { _: 'This is some placeholder content the Profile tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'pills-contact',
                                ariaLabelledBy: 'pills-contact-tab',
                                _: { p: { _: 'This is some placeholder content the Contact tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'pills-disabled',
                                ariaLabelledBy: 'pills-disabled-tab',
                                _: { p: { _: 'This is some placeholder content the Disabled tab’s associated content.' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(TabPillsExample);
            `
        } },
    ]);
}

export default com(Pills);
