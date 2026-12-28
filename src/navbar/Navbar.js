import com from "@xso/com";
import {isObject, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";

import Brand from "./NavbarBrand";
import Nav from "./NavbarNav";
import Toggler from "./NavbarToggler";
import TogglerIcon from "./NavbarTogglerIcon";
import Text from "./NavbarText";

const breakpoints = {
    sm: 'sm',
    md: 'md',
    lg: 'lg',
    xl: 'xl',
    '2xl': '2xl',
    xxl: '2xl',
};

function expandClasses(expand) {
    const classes = [];
    if (!expand) {
        return classes;
    }
    if (expand === true) {
        classes.push('navbar-expand');
        return classes;
    }
    if (isString(expand)) {
        if (expand === 'always' || expand === 'xs' || expand === 'default' || expand === 'navbar-expand') {
            classes.push('navbar-expand');
        } else if (expand.includes('navbar-expand')) {
            classes.push(expand);
        } else if (breakpoints[expand]) {
            classes.push(`${breakpoints[expand]}:navbar-expand`);
        } else {
            classes.push(expand);
        }
        return classes;
    }
    if (isObject(expand)) {
        for (const key of Object.keys(expand)) {
            if (!expand[key]) {
                continue;
            }
            if (key === 'always' || key === 'xs' || key === 'default') {
                classes.push('navbar-expand');
            } else if (breakpoints[key]) {
                classes.push(`${breakpoints[key]}:navbar-expand`);
            } else {
                classes.push(`${key}:navbar-expand`);
            }
        }
    }
    return classes;
}

const Navbar = com(function Navbar(props) {
    const {
        tag = 'nav',
        expand = false,
        translucent = false,
        dark = false,
        theme = null,
        bgTertiary = false,
        role = null,
        _
    } = props;
    const tagName = tag || 'nav';
    let cssClass = 'navbar';
    for (const expandClass of expandClasses(expand)) {
        cssClass += ` ${expandClass}`;
    }
    if (translucent) {
        cssClass += ' navbar-translucent';
    }
    if (bgTertiary) {
        cssClass += ' bg-body-tertiary';
    }
    const extraProps = {};
    if (theme) {
        extraProps['data-bs-theme'] = theme;
    } else if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    }
    if (role) {
        extraProps.role = role;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Navbar.Brand = Brand;
Navbar.Nav = Nav;
Navbar.Toggler = Toggler;
Navbar.TogglerIcon = TogglerIcon;
Navbar.Text = Text;

export default Navbar;
