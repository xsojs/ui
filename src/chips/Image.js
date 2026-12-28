import com from "@xso/com";

import ImageBase from "../image/Image";

function Image(props) {
    const {
        class: className = null,
        alt = '',
        width = 16,
        height = 16,
        ...rest
    } = props;
    let cssClass = 'chip-img';
    if (className) {
        cssClass += ` ${className.trim()}`;
    }
    this.view(()=> [
        { [ImageBase]: {
            ...rest,
            alt,
            width,
            height,
            class: cssClass
        } }
    ]);
}

export default com(Image);
