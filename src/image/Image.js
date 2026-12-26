import com from "@xso/com";
import {isNumber, isString} from "@xso/utils";

import baseProps from "../utils/baseProps";

function Image(props) {
    const {
        src, alt, width, height, fluid = false,
        thumbnail = false, rounded = false,
        floatStart = false, floatEnd = false,
        floatLeft = false, floatRight = false,
        marginAuto = false, block = false,
        _
    } = props;
    let cssClass = '';
    if (fluid) {
        cssClass += ' img-fluid';
    }
    if (thumbnail) {
        cssClass += ' img-thumbnail';
    }
    if (rounded) {
        if (isNumber(rounded) || isString(rounded)) {
            cssClass += ` rounded-${rounded}`;
        } else {
            cssClass += ' rounded';
        }
    }
    if (floatStart || floatLeft) {
        cssClass += ' float-start';
    }
    if (floatEnd || floatRight) {
        cssClass += ' float-end';
    }
    if (marginAuto) {
        cssClass += ' mx-auto';
    }
    if (block) {
        cssClass += ' d-block';
    }
    this.view(()=> [
        { img: {
            ...baseProps(props, { class: cssClass.trim() }),
            src,
            alt,
            width,
            height,
            _
        } }
    ]);
};

export default com(Image);
