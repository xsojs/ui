import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Image from "./Image";
import Caption from "./Caption";

const Figure = com(function Figure(props) {
    const { align = null, alignItems = null, reverse = false, _ } = props;
    let cssClass = 'figure';
    if (reverse) {
        cssClass += ' align-items-end';
    }
    const alignment = alignItems || align;
    if (alignment) {
        if (alignment === 'start' || alignment === 'end' || alignment === 'center' || alignment === 'baseline' || alignment === 'stretch') {
            cssClass += ` align-items-${alignment}`;
        } else {
            cssClass += ` ${alignment}`;
        }
    }
    this.view(()=> [
        { figure: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Figure.Caption = Caption;
Figure.Image = Image;

export default Figure;
