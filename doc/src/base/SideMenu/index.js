import com from "@xso/com";
import css from "@xso/css";
import { navigateTo, Router } from "@xso/router";
import { Nav, Icon } from "@xso/ui";

import { closeMobileMenu } from "../mobileMenu.js";

import style from "./style.js";

function paths(...ds) {
    return ds.map((d) => ({ path: { d } }));
}

const categoryIcons = {
    layout: paths(
        'M6 1H1v14h5zm9 0h-5v5h5zm0 9v5h-5v-5zM0 1a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H1a1 1 0 0 1-1-1zm9 0a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-5a1 1 0 0 1-1-1zm1 8a1 1 0 0 0-1 1v5a1 1 0 0 0 1 1h5a1 1 0 0 0 1-1v-5a1 1 0 0 0-1-1z',
    ),
    content: paths(
        'M5.5 7a.5.5 0 0 0 0 1h5a.5.5 0 0 0 0-1zM5 9.5a.5.5 0 0 1 .5-.5h5a.5.5 0 0 1 0 1h-5a.5.5 0 0 1-.5-.5m0 2a.5.5 0 0 1 .5-.5h2a.5.5 0 0 1 0 1h-2a.5.5 0 0 1-.5-.5',
        'M9.5 0H4a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2V4.5zm0 1v2A1.5 1.5 0 0 0 11 4.5h2V14a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1z',
    ),
    forms: paths(
        'M2 10h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3a1 1 0 0 1 1-1m9-9h3a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1h-3a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1m0 9a1 1 0 0 0-1 1v3a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-3a1 1 0 0 0-1-1zm0-10a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2zM2 9a2 2 0 0 0-2 2v3a2 2 0 0 0 2 2h3a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2zm7 2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2h-3a2 2 0 0 1-2-2zM0 2a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H2a2 2 0 0 1-2-2zm5.354.854a.5.5 0 1 0-.708-.708L3 3.793l-.646-.647a.5.5 0 1 0-.708.708l1 1a.5.5 0 0 0 .708 0z',
    ),
    components: paths(
        'M7.752.066a.5.5 0 0 1 .496 0l3.75 2.143a.5.5 0 0 1 .252.434v3.995l3.498 2A.5.5 0 0 1 16 9.07v4.286a.5.5 0 0 1-.252.434l-3.75 2.143a.5.5 0 0 1-.496 0l-3.502-2-3.502 2.001a.5.5 0 0 1-.496 0l-3.75-2.143A.5.5 0 0 1 0 13.357V9.071a.5.5 0 0 1 .252-.434L3.75 6.638V2.643a.5.5 0 0 1 .252-.434zM4.25 7.504 1.508 9.071l2.742 1.567 2.742-1.567zM7.5 9.933l-2.75 1.571v3.134l2.75-1.571zm1 3.134 2.75 1.571v-3.134L8.5 9.933zm.508-3.996 2.742 1.567 2.742-1.567-2.742-1.567zm2.242-2.433V3.504L8.5 5.076V8.21zM7.5 8.21V5.076L4.75 3.504v3.134zM5.258 2.643 8 4.21l2.742-1.567L8 1.076zM15 9.933l-2.75 1.571v3.134L15 13.067zM3.75 14.638v-3.134L1 9.933v3.134z',
    ),
};

const categories = [
    {
        title: 'Layout',
        icon: 'layout',
        items: [
            { label: 'Containers', href: '/layout/containers' },
            { label: 'Grid', href: '/layout/grid' },
            { label: 'Columns', href: '/layout/columns' },
            { label: 'Gutters', href: '/layout/gutters' },
        ],
    },
    {
        title: 'Content',
        icon: 'content',
        items: [
            { label: 'Typography', href: '/content/typography' },
            { label: 'Images', href: '/content/images' },
            { label: 'Tables', href: '/content/tables' },
        ],
    },
    {
        title: 'Forms',
        icon: 'forms',
        items: [
            { label: 'Form control', href: '/forms/form-control' },
            { label: 'Select', href: '/forms/select' },
            { label: 'Checks & radios', href: '/forms/checks-radios' },
            { label: 'Range', href: '/forms/range' },
            { label: 'Input group', href: '/forms/input-group' },
            { label: 'Floating labels', href: '/forms/floating-labels' },
            { label: 'Form layout', href: '/forms/form-layout' },
            { label: 'Form validation', href: '/forms/form-validation' },
        ],
    },
    {
        title: 'Components',
        icon: 'components',
        items: [
            { label: 'Accordion', href: '/components/accordion' },
            { label: 'Alert', href: '/components/alert' },
            { label: 'Avatar', href: '/components/avatar' },
            { label: 'Badge', href: '/components/badge' },
            { label: 'Breadcrumb', href: '/components/breadcrumb' },
            { label: 'Button', href: '/components/button' },
            { label: 'Button group', href: '/components/button-group' },
            { label: 'Card', href: '/components/card' },
            { label: 'Carousel', href: '/components/carousel' },
            { label: 'Chips', href: '/components/chips' },
            { label: 'Close button', href: '/components/close-button' },
            { label: 'Dialog', href: '/components/dialog' },
            { label: 'Drawer', href: '/components/drawer' },
            { label: 'List group', href: '/components/list-group' },
            { label: 'Menu', href: '/components/menu' },
            { label: 'Nav', href: '/components/nav' },
            { label: 'Nav overflow', href: '/components/nav-overflow' },
            { label: 'Navbar', href: '/components/navbar' },
            { label: 'Pagination', href: '/components/pagination' },
            { label: 'Placeholder', href: '/components/placeholder' },
            { label: 'Popover', href: '/components/popover' },
            { label: 'Scrollspy', href: '/components/scrollspy' },
            { label: 'Spinner', href: '/components/spinner' },
            { label: 'Stepper', href: '/components/stepper' },
            { label: 'Tab', href: '/components/tab' },
            { label: 'Toast', href: '/components/toast' },
            { label: 'Toggler', href: '/components/toggler' },
            { label: 'Tooltip', href: '/components/tooltip' },
        ],
    },
];

function SideMenu() {
    const currentPath = this.state(window.location.pathname);
    const onRouteChange = (path) => {
        currentPath.$val = path;
    };
    this.mount(() => {
        Router.addOnChange(onRouteChange);
    });
    this.unmount(() => {
        Router.removeOnChange(onRouteChange);
    });

    const navLinkClick = (e, link) => {
        e.preventDefault();
        closeMobileMenu();
        window.scrollTo({
            top: 0,
            left: 0,
        });
        navigateTo(link);
    };

    this.view(() => [
        { aside: {
            id: 'docsSideMenu',
            class: css(style.container),
            _: { [Nav]: {
                class: 'flex-column ' + css(style.nav),
                _: categories.flatMap((category) => [
                    { [Nav.Item]: {
                        _: { h6: {
                            class: css(style.category),
                            _: [
                                { [Icon]: {
                                    class: css(style.categoryIcon),
                                    _: categoryIcons[category.icon],
                                } },
                                { span: { class: css(style.categoryLabel), _: category.title } },
                            ],
                        } },
                    } },
                    ...category.items.map((item) => {
                        const active = currentPath.val === item.href;
                        return { [Nav.Item]: {
                            _: { [Nav.Link]: {
                                class: css(style.link),
                                href: item.href,
                                active,
                                onClick: (e) => { navLinkClick(e, item.href); },
                                _: [
                                    { span: {
                                        class: css(style.linkBullet) + (active ? ' ' + css(style.linkBulletActive) : ''),
                                    } },
                                    { span: { class: css(style.linkLabel), _: item.label } },
                                ],
                            } },
                        } };
                    }),
                ]),
            } },
        } },
        { div: {
            class: 'docs-menu-backdrop',
            onClick: closeMobileMenu,
        } },
    ]);
}

export default com(SideMenu);
