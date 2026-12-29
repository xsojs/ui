import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Nav, Tab} from "@xso/ui";
import {tabItem, tabPane} from "../helpers";

function HashLinks() {
    this.view(() => [
        { h3: { _: 'Hash links' } },
        { p: { _: 'Set hash to true on Tab.Pane to add data-bs-hash. The pane is shown when the URL fragment matches its id, on load and on hashchange. Use normal in-page links to test the behavior and add scroll-margin-block-start when using a sticky or fixed navbar.' } },
        { [ExampleBlock]: {
            example: [
                { p: { class: 'd-inline-flex gap-2 mb-0', _: [
                    { a: { href: '#hash-home', _: '#hash-home' } },
                    { a: { href: '#hash-profile', _: '#hash-profile' } },
                    { a: { href: '#hash-contact', _: '#hash-contact' } },
                ] } },
                { [Nav]: { tabs: true, id: 'hashTab', role: 'tablist', _: [
                    tabItem('Home', { id: 'hash-home-tab', target: '#hash-home', active: true }),
                    tabItem('Profile', { id: 'hash-profile-tab', target: '#hash-profile' }),
                    tabItem('Contact', { id: 'hash-contact-tab', target: '#hash-contact' }),
                ] } },
                { [Tab]: { id: 'hashTabContent', _: [
                    tabPane('Home', { id: 'hash-home', active: true, hash: true, ariaLabelledBy: 'hash-home-tab' }),
                    tabPane('Profile', { id: 'hash-profile', hash: true, ariaLabelledBy: 'hash-profile-tab' }),
                    tabPane('Contact', { id: 'hash-contact', hash: true, ariaLabelledBy: 'hash-contact-tab' }),
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Nav, Tab} from "@xso/ui";

                function TabHashLinksExample() {
                    this.view(() => [
                        { p: { class: 'd-inline-flex gap-2 mb-0', _: [
                            { a: { href: '#hash-home', _: '#hash-home' } },
                            { a: { href: '#hash-profile', _: '#hash-profile' } },
                            { a: { href: '#hash-contact', _: '#hash-contact' } },
                        ] } },
                        { [Nav]: { tabs: true, id: 'hashTab', role: 'tablist', _: [
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'hash-home-tab',
                                toggle: 'tab',
                                target: '#hash-home',
                                role: 'tab',
                                ariaControls: 'hash-home',
                                ariaSelected: true,
                                active: true,
                                _: 'Home',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'hash-profile-tab',
                                toggle: 'tab',
                                target: '#hash-profile',
                                role: 'tab',
                                ariaControls: 'hash-profile',
                                ariaSelected: false,
                                _: 'Profile',
                            } } } },
                            { [Nav.Item]: { _: { [Nav.Button]: {
                                id: 'hash-contact-tab',
                                toggle: 'tab',
                                target: '#hash-contact',
                                role: 'tab',
                                ariaControls: 'hash-contact',
                                ariaSelected: false,
                                _: 'Contact',
                            } } } },
                        ] } },
                        { [Tab]: { id: 'hashTabContent', _: [
                            { [Tab.Pane]: {
                                id: 'hash-home',
                                active: true,
                                hash: true,
                                ariaLabelledBy: 'hash-home-tab',
                                _: { p: { _: 'This is some placeholder content the Home tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'hash-profile',
                                hash: true,
                                ariaLabelledBy: 'hash-profile-tab',
                                _: { p: { _: 'This is some placeholder content the Profile tab’s associated content.' } },
                            } },
                            { [Tab.Pane]: {
                                id: 'hash-contact',
                                hash: true,
                                ariaLabelledBy: 'hash-contact-tab',
                                _: { p: { _: 'This is some placeholder content the Contact tab’s associated content.' } },
                            } },
                        ] } },
                    ]);
                }

                export default com(TabHashLinksExample);
            `
        } },
    ]);
}

export default com(HashLinks);
