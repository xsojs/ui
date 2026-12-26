import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Image} from "@xso/ui";
import {placeholder} from "../placeholder.js";

function Picture() {
    this.view(() => [
        { h3: { _: 'Picture' } },
        { p: { _: 'When using the picture element with multiple source elements, place the .img-* classes on the img element, not on picture. Always provide descriptive alt text, or alt="" for decorative images.' } },
        { [ExampleBlock]: {
            example: [
                { picture: { _: [
                    { source: { srcset: placeholder(400, 300, 'Picture source'), type: 'image/svg+xml' } },
                    { [Image]: {
                        src: placeholder(400, 300, 'Picture image'),
                        alt: 'Responsive picture example',
                        fluid: true,
                        thumbnail: true,
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function PictureExample() {
                    this.view(() => [
                        { picture: { _: [
                            { source: { srcset: 'image.svg', type: 'image/svg+xml' } },
                            { [Image]: {
                                src: 'image.svg',
                                alt: 'Responsive picture example',
                                fluid: true,
                                thumbnail: true,
                            } },
                        ] } },
                    ]);
                }

                export default com(PictureExample);
            `
        } },
    ]);
}

export default com(Picture);
