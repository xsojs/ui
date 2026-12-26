import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Image} from "@xso/ui";
import {placeholder} from "../placeholder.js";

function ResponsiveImages() {
    this.view(() => [
        { h3: { _: 'Responsive images' } },
        { p: { _: 'Set fluid to true on Image to add .img-fluid. The image scales with its parent width instead of overflowing it.' } },
        { [ExampleBlock]: {
            example: [
                { [Image]: {
                    src: placeholder(1200, 250, 'Responsive image'),
                    alt: 'Responsive image',
                    fluid: true,
                    rounded: '3',
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function ResponsiveImageExample() {
                    this.view(() => [
                        { [Image]: {
                            src: 'responsive-image.svg',
                            alt: 'Responsive image',
                            fluid: true,
                            rounded: 3,
                        } },
                    ]);
                }

                export default com(ResponsiveImageExample);
            `
        } },
    ]);
}

export default com(ResponsiveImages);
