import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Image} from "@xso/ui";
import {placeholder} from "../placeholder.js";

function AligningImages() {
    this.view(() => [
        { h3: { _: 'Aligning images' } },
        { p: { _: 'Use floatStart and floatEnd to align images to the start or end, or combine block and marginAuto to center a block image. You can also wrap Image in a text-center container.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'clearfix', _: [
                    { [Image]: { src: placeholder(200, 200), alt: 'Placeholder image', rounded: true, floatStart: true } },
                    { [Image]: { src: placeholder(200, 200), alt: 'Placeholder image', rounded: true, floatEnd: true } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function AligningImages() {
                    this.view(() => [
                        { div: { class: 'clearfix', _: [
                            { [Image]: { src: 'image.svg', alt: 'Placeholder image', rounded: true, floatStart: true } },
                            { [Image]: { src: 'image.svg', alt: 'Placeholder image', rounded: true, floatEnd: true } },
                        ] } },
                    ]);
                }

                export default com(AligningImages);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { [Image]: {
                    src: placeholder(200, 200),
                    alt: 'Placeholder image',
                    rounded: true,
                    block: true,
                    marginAuto: true,
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function CenteredImage() {
                    this.view(() => [
                        { [Image]: {
                            src: 'image.svg',
                            alt: 'Placeholder image',
                            rounded: true,
                            block: true,
                            marginAuto: true,
                        } },
                    ]);
                }

                export default com(CenteredImage);
            `
        } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'text-center', _: [
                    { [Image]: { src: placeholder(200, 200), alt: 'Placeholder image', rounded: true } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Image} from "@xso/ui";

                function TextCenteredImage() {
                    this.view(() => [
                        { div: { class: 'text-center', _: [
                            { [Image]: { src: 'image.svg', alt: 'Placeholder image', rounded: true } },
                        ] } },
                    ]);
                }

                export default com(TextCenteredImage);
            `
        } },
    ]);
}

export default com(AligningImages);
