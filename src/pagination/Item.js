import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const {
        tag = 'li',
        active = false,
        disabled = false,
        ariaCurrent = null,
        _
    } = props;
    const tagName = tag || 'li';
    let cssClass = 'page-item';
    if (active) {
        cssClass += ' active';
    }
    if (disabled) {
        cssClass += ' disabled';
    }
    const extraProps = {};
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'page' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    }
    this.view(()=> [
        { [tagName]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
}

export default com(Item);
