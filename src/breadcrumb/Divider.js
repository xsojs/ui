import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Divider(props) {
    const { _ } = props;
    this.view(()=> [
        { li: {
            ...baseProps(props, { class: 'breadcrumb-divider' }),
            _
        } }
    ]);
};

export default com(Divider);
