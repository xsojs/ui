import com from "@xso/com";

import baseProps from "../utils/baseProps";

function Image(props) {
    const {
        src,
        alt = '',
        width = null,
        height = null,
    } = props;
    const extraProps = {};
    if (src !== undefined && src !== null) {
        extraProps.src = src;
    }
    if (alt !== undefined && alt !== null) {
        extraProps.alt = alt;
    }
    if (width !== null && width !== undefined) {
        extraProps.width = width;
    }
    if (height !== null && height !== undefined) {
        extraProps.height = height;
    }
    this.view(()=> [
        { img: {
            ...extraProps,
            ...baseProps(props, { class: 'avatar-img' })
        } }
    ]);
}

export default com(Image);
