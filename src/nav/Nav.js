import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Link from "./Link";
import Button from "./Button";
import Overflow from "./Overflow";

const Nav = com(function Nav(props) {
    const {
        tag = 'ul',
        bar = false,
        tabs = false,
        pills = false,
        underline = false,
        fill = false,
        justified = false,
        vertical = false,
        scroll = false,
        role = null,
        ariaOrientation = null,
        _
    } = props;
    const tagName = tag || 'ul';
    let cssClass = 'nav';
    if (bar) {
        cssClass += ' navbar-nav';
    }
    if (tabs) {
        cssClass += ' nav-tabs';
    }
    if (pills) {
        cssClass += ' nav-pills';
    }
    if (underline) {
        cssClass += ' nav-underline';
    }
    if (fill) {
        cssClass += ' nav-fill';
    }
    if (justified) {
        cssClass += ' nav-justified';
    }
    if (vertical) {
        cssClass += ' flex-column';
        if (pills) {
            cssClass += ' nav-pills-vertical';
        }
    }
    if (bar && scroll) {
        cssClass += ' navbar-nav-scroll';
    }
    const extraProps = {};
    if (role) {
        extraProps.role = role;
    }
    if (ariaOrientation) {
        extraProps['aria-orientation'] = ariaOrientation;
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Nav.Item = Item;
Nav.Link = Link;
Nav.Button = Button;
Nav.Overflow = Overflow;

export default Nav;
