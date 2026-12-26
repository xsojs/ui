export function tableCellClass(props) {
    const {
        theme = null, mode = null,
        active = false,
        alignMiddle = false, alignTop = false, alignBottom = false,
    } = props;
    const variant = theme || mode;
    let cssClass = '';
    if (variant) {
        cssClass += ` theme-${variant}`;
    }
    if (active) {
        cssClass += ' table-active';
    }
    if (alignMiddle) {
        cssClass += ' align-middle';
    } else if (alignTop) {
        cssClass += ' align-top';
    } else if (alignBottom) {
        cssClass += ' align-bottom';
    }
    return cssClass.trim();
}
