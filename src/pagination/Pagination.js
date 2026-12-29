import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Link from "./Link";

const Pagination = com(function Pagination(props) {
    const {
        tag = 'ul',
        ariaLabel = 'Page navigation',
        size = null,
        theme = null,
        mode = null,
        _
    } = props;
    const tagName = tag || 'ul';
    let cssClass = 'pagination';
    if (size === 'sm' || size === 'small') {
        cssClass += ' pagination-sm';
    } else if (size === 'lg' || size === 'large') {
        cssClass += ' pagination-lg';
    }
    const variant = theme || mode;
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    this.view(()=> [
        { nav: {
            'aria-label': ariaLabel,
            _: { [tagName]: {
                ...baseProps(props, { class: cssClass }),
                _
            } }
        } }
    ]);
});

Pagination.Item = Item;
Pagination.Link = Link;

export default Pagination;
