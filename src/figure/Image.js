import com from "@xso/com";

import Image from "../image/Image";

const FigImage = com(function FigImage(props) {
    const { _ } = props;
    const className = props.class ? `figure-image ${props.class}` : 'figure-image';
    this.view(()=> [
        { [Image]: {
            ...props,
            class: className,
            _
        } }
    ]);
});

export default FigImage;
