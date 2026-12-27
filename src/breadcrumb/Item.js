import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Item(props) {
    const { active = false, ariaCurrent, _ } = props;
    const extraProps = {};
    if (ariaCurrent !== undefined && ariaCurrent !== null) {
        extraProps['aria-current'] = ariaCurrent === true ? 'page' : ariaCurrent === false ? 'false' : String(ariaCurrent);
    } else if (active) {
        extraProps['aria-current'] = 'page';
    }
    this.view(()=> [
        { li: {
            ...extraProps,
            ...baseProps(props, { class: 'breadcrumb-item' }),
            _
        } }
    ]);
};

export default com(Item);
