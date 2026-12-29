import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabPane, tabTrigger} from "../helpers";

function VerticalPills() {
    this.view(() => [
        { h3: { _: 'Vertical pills' } },
        { p: { _: 'Set pills and vertical to true on Nav and set ariaOrientation to "vertical" for vertical tab lists. Place the nav and Tab content in a flex row.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex align-items-start', _: [
                    { [Nav]: { tag: 'div', pills: true, vertical: true, id: 'v-pills-tab', role: 'tablist', ariaOrientation: 'vertical', class: 'me-4', _: [
                        tabTrigger('Home', { id: 'v-pills-home-tab', target: '#v-pills-home', active: true }),
                        tabTrigger('Profile', { id: 'v-pills-profile-tab', target: '#v-pills-profile' }),
                        tabTrigger('Disabled', { id: 'v-pills-disabled-tab', target: '#v-pills-disabled', disabled: true }),
                        tabTrigger('Messages', { id: 'v-pills-messages-tab', target: '#v-pills-messages' }),
                        tabTrigger('Settings', { id: 'v-pills-settings-tab', target: '#v-pills-settings' }),
                    ] } },
                    { [Tab]: { id: 'v-pills-tabContent', _: [
                        tabPane('Home', { id: 'v-pills-home', active: true, ariaLabelledBy: 'v-pills-home-tab' }),
                        tabPane('Profile', { id: 'v-pills-profile', ariaLabelledBy: 'v-pills-profile-tab' }),
                        tabPane('Disabled', { id: 'v-pills-disabled', ariaLabelledBy: 'v-pills-disabled-tab' }),
                        tabPane('Messages', { id: 'v-pills-messages', ariaLabelledBy: 'v-pills-messages-tab' }),
                        tabPane('Settings', { id: 'v-pills-settings', ariaLabelledBy: 'v-pills-settings-tab' }),
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabVerticalPillsExample() {
                    this.view(() => [
                        { div: { class: 'd-flex align-items-start', _: [
                            { [Nav]: { tag: 'div', pills: true, vertical: true, id: 'v-pills-tab', role: 'tablist', ariaOrientation: 'vertical', class: 'me-4', _: [
                                { [Nav.Button]: {
                                    id: 'v-pills-home-tab',
                                    toggle: 'tab',
                                    target: '#v-pills-home',
                                    role: 'tab',
                                    ariaControls: 'v-pills-home',
                                    ariaSelected: true,
                                    active: true,
                                    _: 'Home',
                                } },
                                { [Nav.Button]: {
                                    id: 'v-pills-profile-tab',
                                    toggle: 'tab',
                                    target: '#v-pills-profile',
                                    role: 'tab',
                                    ariaControls: 'v-pills-profile',
                                    ariaSelected: false,
                                    _: 'Profile',
                                } },
                                { [Nav.Button]: {
                                    id: 'v-pills-disabled-tab',
                                    toggle: 'tab',
                                    target: '#v-pills-disabled',
                                    role: 'tab',
                                    ariaControls: 'v-pills-disabled',
                                    ariaSelected: false,
                                    disabled: true,
                                    _: 'Disabled',
                                } },
                            ] } },
                            { [Tab]: { id: 'v-pills-tabContent', _: [
                                { [Tab.Pane]: {
                                    id: 'v-pills-home',
                                    active: true,
                                    ariaLabelledBy: 'v-pills-home-tab',
                                    _: { p: { _: 'This is some placeholder content the Home tab’s associated content.' } },
                                } },
                                { [Tab.Pane]: {
                                    id: 'v-pills-profile',
                                    ariaLabelledBy: 'v-pills-profile-tab',
                                    _: { p: { _: 'This is some placeholder content the Profile tab’s associated content.' } },
                                } },
                                { [Tab.Pane]: {
                                    id: 'v-pills-disabled',
                                    ariaLabelledBy: 'v-pills-disabled-tab',
                                    _: { p: { _: 'This is some placeholder content the Disabled tab’s associated content.' } },
                                } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(TabVerticalPillsExample);
            `
        } },
    ]);
}

export default com(VerticalPills);
