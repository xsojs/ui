import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Col, ListGroup, Row, Tab} from "@xso/ui";

const items = [
    { id: 'list-home', label: 'Home', active: true },
    { id: 'list-profile', label: 'Profile' },
    { id: 'list-messages', label: 'Messages' },
    { id: 'list-settings', label: 'Settings' },
];

function ListGroups() {
    this.view(() => [
        { h3: { _: 'List groups' } },
        { p: { _: 'The Tab plugin also works with ListGroup. Set toggle to "tab" and href to the pane selector on each ListGroup.Link, and pair them with Tab.Pane elements.' } },
        { [ExampleBlock]: {
            example: [
                { [Row]: { _: [
                    { [Col]: { span: 4, _: [
                        { [ListGroup]: { tag: 'div', id: 'list-tab', role: 'tablist', _: items.map(({ id, label, active }) => ({
                            [ListGroup.Link]: {
                                id: `${id}-list`,
                                toggle: 'tab',
                                href: `#${id}`,
                                role: 'tab',
                                ariaControls: id,
                                ariaSelected: Boolean(active),
                                active: Boolean(active),
                                _: label,
                            },
                        })) } },
                    ] } },
                    { [Col]: { span: 8, _: [
                        { [Tab]: { id: 'list-tabContent', _: items.map(({ id, label, active }) => ({
                            [Tab.Pane]: {
                                id,
                                active: Boolean(active),
                                ariaLabelledBy: `${id}-list`,
                                _: { p: { _: `Some placeholder content in a paragraph relating to “${label}”.` } },
                            },
                        })) } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Col, ListGroup, Row, Tab} from "@xso/ui";

                function TabListGroupExample() {
                    this.view(() => [
                        { [Row]: { _: [
                            { [Col]: { span: 4, _: [
                                { [ListGroup]: { tag: 'div', id: 'list-tab', role: 'tablist', _: [
                                    { [ListGroup.Link]: {
                                        id: 'list-home-list',
                                        toggle: 'tab',
                                        href: '#list-home',
                                        role: 'tab',
                                        ariaControls: 'list-home',
                                        ariaSelected: true,
                                        active: true,
                                        _: 'Home',
                                    } },
                                    { [ListGroup.Link]: {
                                        id: 'list-profile-list',
                                        toggle: 'tab',
                                        href: '#list-profile',
                                        role: 'tab',
                                        ariaControls: 'list-profile',
                                        ariaSelected: false,
                                        _: 'Profile',
                                    } },
                                    { [ListGroup.Link]: {
                                        id: 'list-messages-list',
                                        toggle: 'tab',
                                        href: '#list-messages',
                                        role: 'tab',
                                        ariaControls: 'list-messages',
                                        ariaSelected: false,
                                        _: 'Messages',
                                    } },
                                    { [ListGroup.Link]: {
                                        id: 'list-settings-list',
                                        toggle: 'tab',
                                        href: '#list-settings',
                                        role: 'tab',
                                        ariaControls: 'list-settings',
                                        ariaSelected: false,
                                        _: 'Settings',
                                    } },
                                ] } },
                            ] } },
                            { [Col]: { span: 8, _: [
                                { [Tab]: { id: 'list-tabContent', _: [
                                    { [Tab.Pane]: {
                                        id: 'list-home',
                                        active: true,
                                        ariaLabelledBy: 'list-home-list',
                                        _: { p: { _: 'Some placeholder content in a paragraph relating to “Home”.' } },
                                    } },
                                    { [Tab.Pane]: {
                                        id: 'list-profile',
                                        ariaLabelledBy: 'list-profile-list',
                                        _: { p: { _: 'Some placeholder content in a paragraph relating to “Profile”.' } },
                                    } },
                                    { [Tab.Pane]: {
                                        id: 'list-messages',
                                        ariaLabelledBy: 'list-messages-list',
                                        _: { p: { _: 'Some placeholder content in a paragraph relating to “Messages”.' } },
                                    } },
                                    { [Tab.Pane]: {
                                        id: 'list-settings',
                                        ariaLabelledBy: 'list-settings-list',
                                        _: { p: { _: 'Some placeholder content in a paragraph relating to “Settings”.' } },
                                    } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(TabListGroupExample);
            `
        } },
    ]);
}

export default com(ListGroups);
