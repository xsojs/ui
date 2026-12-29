import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabPane, tabTrigger} from "../helpers";

function Buttons() {
    this.view(() => [
        { h3: { _: 'With buttons' } },
        { p: { _: 'Tab triggers can use arbitrary nav markup. Use Nav with tag set to "div" inside a wrapping nav element so role="tablist" is not applied directly to the nav landmark.' } },
        { [ExampleBlock]: {
            example: [
                { nav: { _: [
                    { [Nav]: { tag: 'div', tabs: true, id: 'nav-tab2', role: 'tablist', _: [
                        tabTrigger('Home', { id: 'nav-home-tab2', target: '#nav-home2', active: true }),
                        tabTrigger('Profile', { id: 'nav-profile-tab2', target: '#nav-profile2' }),
                        tabTrigger('Contact', { id: 'nav-contact-tab2', target: '#nav-contact2' }),
                        tabTrigger('Disabled', { id: 'nav-disabled-tab2', target: '#nav-disabled2', disabled: true }),
                    ] } },
                    { [Tab]: { id: 'nav-tabContent2', _: [
                        tabPane('Home', { id: 'nav-home2', active: true, ariaLabelledBy: 'nav-home-tab2' }),
                        tabPane('Profile', { id: 'nav-profile2', ariaLabelledBy: 'nav-profile-tab2' }),
                        tabPane('Contact', { id: 'nav-contact2', ariaLabelledBy: 'nav-contact-tab2' }),
                        tabPane('Disabled', { id: 'nav-disabled2', ariaLabelledBy: 'nav-disabled-tab2' }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabButtonsExample() {
                    this.view(() => [
                        { nav: { _: [
                            { [Nav]: { tag: 'div', tabs: true, id: 'nav-tab2', role: 'tablist', _: [
                                { [Nav.Button]: {
                                    id: 'nav-home-tab2',
                                    toggle: 'tab',
                                    target: '#nav-home2',
                                    role: 'tab',
                                    ariaControls: 'nav-home2',
                                    ariaSelected: true,
                                    active: true,
                                    _: 'Home',
                                } },
                                { [Nav.Button]: {
                                    id: 'nav-profile-tab2',
                                    toggle: 'tab',
                                    target: '#nav-profile2',
                                    role: 'tab',
                                    ariaControls: 'nav-profile2',
                                    ariaSelected: false,
                                    _: 'Profile',
                                } },
                                { [Nav.Button]: {
                                    id: 'nav-contact-tab2',
                                    toggle: 'tab',
                                    target: '#nav-contact2',
                                    role: 'tab',
                                    ariaControls: 'nav-contact2',
                                    ariaSelected: false,
                                    _: 'Contact',
                                } },
                                { [Nav.Button]: {
                                    id: 'nav-disabled-tab2',
                                    toggle: 'tab',
                                    target: '#nav-disabled2',
                                    role: 'tab',
                                    ariaControls: 'nav-disabled2',
                                    ariaSelected: false,
                                    disabled: true,
                                    _: 'Disabled',
                                } },
                            ] } },
                            { [Tab]: { id: 'nav-tabContent2', _: [
                                { [Tab.Pane]: {
                                    id: 'nav-home2',
                                    active: true,
                                    ariaLabelledBy: 'nav-home-tab2',
                                    _: { p: { _: 'This is some placeholder content the Home tab’s associated content.' } },
                                } },
                                { [Tab.Pane]: {
                                    id: 'nav-profile2',
                                    ariaLabelledBy: 'nav-profile-tab2',
                                    _: { p: { _: 'This is some placeholder content the Profile tab’s associated content.' } },
                                } },
                                { [Tab.Pane]: {
                                    id: 'nav-contact2',
                                    ariaLabelledBy: 'nav-contact-tab2',
                                    _: { p: { _: 'This is some placeholder content the Contact tab’s associated content.' } },
                                } },
                                { [Tab.Pane]: {
                                    id: 'nav-disabled2',
                                    ariaLabelledBy: 'nav-disabled-tab2',
                                    _: { p: { _: 'This is some placeholder content the Disabled tab’s associated content.' } },
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(TabButtonsExample);
            `
        } },
    ]);
}

export default com(Buttons);
