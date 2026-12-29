import com from "@xso/com";
import css from "@xso/css";
import { navigateTo, Router } from "@xso/router";
import { Nav, Icon } from "@xso/ui";

import { closeMobileMenu } from "../mobileMenu.js";

import categories from "./categories.js";
import categoryIcons from "./icons.js";
import style from "./style.js";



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
