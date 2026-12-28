import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Subtitle(props) {
    const { tag = 'p', _ } = props;
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: 'card-subtitle' }),
            _
        } }
    ]);
}

export default com(Subtitle);
