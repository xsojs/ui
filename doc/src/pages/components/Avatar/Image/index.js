import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Avatar} from "@xso/ui";
import {placeholder} from "../placeholder";

function Image() {
    this.view(() => [
        { h4: { _: 'Image' } },
        { p: { _: 'Use Avatar with src and alt for an image avatar. The wrapper sets the size with --bs-avatar-size.' } },
        { [ExampleBlock]: {
            example: [
                { [Avatar]: { src: placeholder('M'), alt: 'mdo' } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function ImageAvatarExample() {
                    this.view(() => [
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                    ]);
                }

                export default com(ImageAvatarExample);
            `
        } },
        { p: { _: 'Use Avatar.Image on its own when you only need a single image element. Set width and height to control its size.' } },
        { [ExampleBlock]: {
            example: [
                { [Avatar.Image]: {
                    src: placeholder('M'),
                    alt: 'mdo',
                    width: 50,
                    height: 50,
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function StandaloneAvatarImageExample() {
                    this.view(() => [
                        { [Avatar.Image]: {
                            src: 'avatar.jpg',
                            alt: 'mdo',
                            width: 50,
                            height: 50,
                        } },
                    ]);
                }

                export default com(StandaloneAvatarImageExample);
            `
        } },
    ]);
}

export default com(Image);
