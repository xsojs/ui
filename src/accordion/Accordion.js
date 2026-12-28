import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Header from "./Header";
import Body from "./Body";
import Icon from "./Icon";

const Accordion = com(function Accordion(props) {
    const {
        theme = null,
        small = false,
        size = null,
        flush = false,
        gap = false,
        _
    } = props;
    let cssClass = 'accordion';
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (small || size === 'sm' || size === 'small') {
        cssClass += ' accordion-sm';
    }
    if (flush) {
        cssClass += ' accordion-flush';
    }
    if (gap) {
        cssClass += ' accordion-gap';
    }
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Accordion.Item = Item;
Accordion.Header = Header;
Accordion.Body = Body;
Accordion.Icon = Icon;

export default Accordion;
