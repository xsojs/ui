import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Body(props) {
    const { _ } = props;
    this.view(()=> [
        { div: {
            ...baseProps(props, { class: 'accordion-body' }),
            _
        } }
    ]);
}

export default com(Body);
