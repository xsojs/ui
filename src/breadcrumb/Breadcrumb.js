import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Item from "./Item";
import Link from "./Link";
import Divider from "./Divider";

const Breadcrumb = com(function Breadcrumb(props) {
    const { ariaLabel = 'breadcrumb', _ } = props;
    this.view(()=> [
        { nav: {
            'aria-label': ariaLabel,
            _: { ol: {
                ...baseProps(props, { class: 'breadcrumb' }),
                _
            } }
        } }
    ]);
});

Breadcrumb.Item = Item;
Breadcrumb.Link = Link;
Breadcrumb.Divider = Divider;

export default Breadcrumb;
