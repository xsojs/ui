import com from "@xso/com";

import baseProps from "../utils/baseProps";

const labels = {
    online: 'Online',
    offline: 'Offline',
    busy: 'Busy',
    away: 'Away',
};

function Status(props) {
    const {
        status = 'online',
        ariaLabel = null,
        tag = 'span',
    } = props;
    let cssClass = 'avatar-status';
    if (status) {
        cssClass += ` status-${status}`;
    }
    const extraProps = {
        role: 'img',
        'aria-label': ariaLabel || labels[status] || status,
    };
    this.view(()=> [
        { [tag]: {
            ...extraProps,
            ...baseProps(props, { class: cssClass })
        } }
    ]);
}

export default com(Status);
