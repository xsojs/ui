import com from "@xso/com";
import css from "@xso/css";
import { navigateTo } from "@xso/router";
import {Nav} from "@xso/ui";

import style from "./style.js";

const classNavTitle = 'mt-5 px-0';
const classNavLink = 'px-0';

function SideMenu() {

    const navLinkClick = (e, link) => {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            left: 0,
        });
        navigateTo(link);
    }
    this.view(() => [
        { aside: {
            class: 'px-3 pt-2 text-white '+ css(style.container),
            _: { [Nav]: {
                pills: true,
                class: 'flex-column mb-md-auto mb-0 align-items-md-start '+ css(style.nav),
                _: [
                    { [Nav.Item]: {
                        _: { h6: {
                            class: classNavTitle,
                            _: 'Layout',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/layout/containers',
                            onClick: (e)=> { navLinkClick(e, '/layout/containers'); },
                            _: 'Containers',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/layout/grid',
                            onClick: (e)=> { navLinkClick(e, '/layout/grid'); },
                            _: 'Grid',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/layout/columns',
                            onClick: (e)=> { navLinkClick(e, '/layout/columns'); },
                            _: 'Columns',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/layout/gutters',
                            onClick: (e)=> { navLinkClick(e, '/layout/gutters'); },
                            _: 'Gutters',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { h6: {
                            class: 'mt-5 px-0',
                            _: 'Content',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/content/typography',
                            onClick: (e)=> { navLinkClick(e, '/content/typography'); },
                            _: 'Typography',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/content/images',
                            onClick: (e)=> { navLinkClick(e, '/content/images'); },
                            _: 'Images',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/content/tables',
                            onClick: (e)=> { navLinkClick(e, '/content/tables'); },
                            _: 'Tables',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { h6: {
                            class: classNavTitle,
                            _: 'Forms',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/form-control',
                            onClick: (e)=> { navLinkClick(e, '/forms/form-control'); },
                            _: 'Form control',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/select',
                            onClick: (e)=> { navLinkClick(e, '/forms/select'); },
                            _: 'Select',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/checks-radios',
                            onClick: (e)=> { navLinkClick(e, '/forms/checks-radios'); },
                            _: 'Checks & radios',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/range',
                            onClick: (e)=> { navLinkClick(e, '/forms/range'); },
                            _: 'Range',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/input-group',
                            onClick: (e)=> { navLinkClick(e, '/forms/input-group'); },
                            _: 'Input group',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/floating-labels',
                            onClick: (e)=> { navLinkClick(e, '/forms/floating-labels'); },
                            _: 'Floating labels',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/form-layout',
                            onClick: (e)=> { navLinkClick(e, '/forms/form-layout'); },
                            _: 'Form layout',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/forms/form-validation',
                            onClick: (e)=> { navLinkClick(e, '/forms/form-validation'); },
                            _: 'Form validation',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { h6: {
                            class: classNavTitle,
                            _: 'Components',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/accordion',
                            onClick: (e)=> { navLinkClick(e, '/components/accordion'); },
                            _: 'Accordion',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/alert',
                            onClick: (e)=> { navLinkClick(e, '/components/alert'); },
                            _: 'Alert',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/avatar',
                            onClick: (e)=> { navLinkClick(e, '/components/avatar'); },
                            _: 'Avatar',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/badge',
                            onClick: (e)=> { navLinkClick(e, '/components/badge'); },
                            _: 'Badge',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                                class: classNavLink,
                                href: '/components/breadcrumb',
                                onClick: (e)=> { navLinkClick(e, '/components/breadcrumb'); },
                                _: 'Breadcrumb',
                            } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/button',
                            onClick: (e)=> { navLinkClick(e, '/components/button'); },
                            _: 'Button',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                            class: classNavLink,
                            href: '/components/button-group',
                            onClick: (e)=> { navLinkClick(e, '/components/button-group'); },
                            _: 'Button group',
                        } } // Nav.Link
                    } }, // Nav.Item
                    { [Nav.Item]: {
                        _: { [Nav.Link]: {
                                class: classNavLink,
                                href: '/components/menu',
                                onClick: (e)=> { navLinkClick(e, '/components/menu'); },
                                _: 'Menu',
                            } } // Nav.Link
                    } }, // Nav.Item
                ]
            }} // Nav
        } } // div
    ]);
}

export default com(SideMenu);
