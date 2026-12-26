import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Link from "./Link";
import Button from "./Button";
import Header from "./Header";
import Divider from "./Divider";
import Text from "./Text";
import Submenu from "./Submenu";

const Menu = com(function Menu(props) {
    const {
        show = false,
        static: isStatic = false,
        positionStatic = false,
        dark = false,
        theme = null,
        translucent = false,
        scrollable = false,
        placement = null,
        _
    } = props;
    let cssClass = 'menu';
    if (show) {
        cssClass += ' show';
    }
    if (isStatic || positionStatic) {
        cssClass += ' position-static';
    }
    if (translucent) {
        cssClass += ' menu-translucent';
    }
    if (scrollable) {
        cssClass += ' menu-scrollable';
    }
    const extraProps = {};
    if (dark) {
        extraProps['data-bs-theme'] = 'dark';
    } else if (theme) {
        extraProps['data-bs-theme'] = theme;
    }
    if (placement) {
        extraProps['data-bs-placement'] = placement;
    }
    this.view(()=> [
        { div: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Menu.Item = Item;
Menu.Link = Link;
Menu.Button = Button;
Menu.Header = Header;
Menu.Divider = Divider;
Menu.Text = Text;
Menu.Submenu = Submenu;

export default Menu;
