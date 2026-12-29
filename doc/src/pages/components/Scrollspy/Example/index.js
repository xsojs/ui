import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Menu, Nav, Navbar, Scrollspy} from "@xso/ui";
import {scrollPaneStyle, scrollSections} from "../helpers";

const sections = [
    { id: 'scrollspyHeading1', title: 'First heading' },
    { id: 'scrollspyHeading2', title: 'Second heading' },
    { id: 'scrollspyHeading3', title: 'Third heading' },
    { id: 'scrollspyHeading4', title: 'Fourth heading' },
    { id: 'scrollspyHeading5', title: 'Fifth heading' },
];

function Example() {
    this.view(() => [
        { h3: { _: 'Navbar' } },
        { p: { _: 'Scroll the container below and watch the active link change. Menu items inside the navigation are highlighted too.' } },
        { [ExampleBlock]: {
            example: [
                { [Navbar]: { id: 'navbar-example2', class: 'bg-1 px-3 mb-3 rounded-2', _: [
                    { [Navbar.Brand]: { tag: 'span', class: 'me-auto', _: 'Navbar' } },
                    { [Nav]: { pills: true, _: [
                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#scrollspyHeading1', _: 'First' } } } },
                        { [Nav.Item]: { _: { [Nav.Link]: { href: '#scrollspyHeading2', _: 'Second' } } } },
                        { [Nav.Item]: { _: [
                            { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Menu' } },
                            { [Menu]: { _: [
                                { [Menu.Item]: { href: '#scrollspyHeading3', _: 'Third' } },
                                { [Menu.Item]: { href: '#scrollspyHeading4', _: 'Fourth' } },
                                { [Menu.Divider]: {} },
                                { [Menu.Item]: { href: '#scrollspyHeading5', _: 'Fifth' } },
                            ] } },
                        ] } },
                    ] } },
                ] } },
                { [Scrollspy]: {
                    target: '#navbar-example2',
                    rootMargin: '0px 0px -40%',
                    smoothScroll: true,
                    style: scrollPaneStyle,
                    class: 'bg-1 p-3 rounded-2',
                    _: scrollSections(sections),
                } },
            ],
            code: `
                import com from "@xso/com";

                import {H4, Menu, Nav, Navbar, Scrollspy} from "@xso/ui";

                function ScrollspyNavbarExample() {
                    this.view(() => [
                        { [Navbar]: { id: 'navbar-example2', class: 'bg-1 px-3 mb-3 rounded-2', _: [
                            { [Navbar.Brand]: { tag: 'span', class: 'me-auto', _: 'Navbar' } },
                            { [Nav]: { pills: true, _: [
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#scrollspyHeading1', _: 'First' } } } },
                                { [Nav.Item]: { _: { [Nav.Link]: { href: '#scrollspyHeading2', _: 'Second' } } } },
                                { [Nav.Item]: { _: [
                                    { [Nav.Button]: { menuToggle: true, ariaExpanded: false, _: 'Menu' } },
                                    { [Menu]: { _: [
                                        { [Menu.Item]: { href: '#scrollspyHeading3', _: 'Third' } },
                                        { [Menu.Item]: { href: '#scrollspyHeading4', _: 'Fourth' } },
                                        { [Menu.Divider]: {} },
                                        { [Menu.Item]: { href: '#scrollspyHeading5', _: 'Fifth' } },
                                    ] } },
                                ] } },
                            ] } },
                        ] } },
                        { [Scrollspy]: {
                            target: '#navbar-example2',
                            rootMargin: '0px 0px -40%',
                            smoothScroll: true,
                            style: { height: '240px', overflowY: 'auto', position: 'relative' },
                            class: 'bg-1 p-3 rounded-2',
                            _: [
                                { [H4]: { id: 'scrollspyHeading1', _: 'First heading' } },
                                { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                { [H4]: { id: 'scrollspyHeading2', _: 'Second heading' } },
                                { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                { [H4]: { id: 'scrollspyHeading3', _: 'Third heading' } },
                                { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                { [H4]: { id: 'scrollspyHeading4', _: 'Fourth heading' } },
                                { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                                { [H4]: { id: 'scrollspyHeading5', _: 'Fifth heading' } },
                                { p: { _: 'This is some placeholder content for the scrollspy page.' } },
                            ],
                        } },
                    ]);
                }

                export default com(ScrollspyNavbarExample);
            `
        } },
    ]);
}

export default com(Example);
