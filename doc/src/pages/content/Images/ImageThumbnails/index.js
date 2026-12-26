import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Image} from "@xso/ui";
import {placeholder} from "../placeholder.js";

function ImageThumbnails() {
    this.view(() => [
        { h3: { _: 'Image thumbnails' } },
        { p: { _: 'Set thumbnail to true on Image to render .img-thumbnail with a bordered, rounded frame.' } },
        { [ExampleBlock]: {
            example: [
                { [Image]: {
                    src: placeholder(200, 200),
                    alt: 'A generic square placeholder image with a border',
                    thumbnail: true,
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function ThumbnailExample() {
                    this.view(() => [
                        { [Image]: {
                            src: 'thumbnail.svg',
                            alt: 'A generic square placeholder image with a border',
                            thumbnail: true,
                        } },
                    ]);
                }

                export default com(ThumbnailExample);
            `
        } },
    ]);
}

export default com(ImageThumbnails);
