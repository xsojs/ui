import com from '@xso/com';

import ResponsiveImages from "./ResponsiveImages";
import ImageThumbnails from "./ImageThumbnails";
import AligningImages from "./AligningImages";
import Figures from "./Figures";
import Picture from "./Picture";
import Css from "./Css";

function ImagesPage() {
    this.view(() => [
        { h1: { _: 'Images' } },
        { p: { _: 'Use the Image and Figure components to make images responsive and add lightweight styles such as thumbnails, alignment, and captions.' } },
        { [ResponsiveImages]: {} },
        { [ImageThumbnails]: {} },
        { [AligningImages]: {} },
        { [Figures]: {} },
        { [Picture]: {} },
        { [Css]: {} },
    ]);
}

export default com(ImagesPage);
