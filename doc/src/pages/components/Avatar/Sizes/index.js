import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Avatar} from "@xso/ui";
import {placeholder} from "../placeholder";

function Sizes() {
    this.view(() => [
        { h3: { _: 'Sizes' } },
        { p: { _: 'Set size to xs, sm, lg, or xl. Omit it for the default size.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap align-items-center gap-2', _: [
                    { [Avatar]: { size: 'xs', src: placeholder('M'), alt: 'mdo' } },
                    { [Avatar]: { size: 'sm', src: placeholder('M'), alt: 'mdo' } },
                    { [Avatar]: { src: placeholder('M'), alt: 'mdo' } },
                    { [Avatar]: { size: 'lg', src: placeholder('M'), alt: 'mdo' } },
                    { [Avatar]: { size: 'xl', src: placeholder('M'), alt: 'mdo' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarSizesExample() {
                    this.view(() => [
                        { [Avatar]: { size: 'xs', src: 'avatar.jpg', alt: 'mdo' } },
                        { [Avatar]: { size: 'sm', src: 'avatar.jpg', alt: 'mdo' } },
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                        { [Avatar]: { size: 'lg', src: 'avatar.jpg', alt: 'mdo' } },
                        { [Avatar]: { size: 'xl', src: 'avatar.jpg', alt: 'mdo' } },
                    ]);
                }

                export default com(AvatarSizesExample);
            `
        } },
        { p: { _: 'Set --bs-avatar-size in style to create a custom size.' } },
        { [ExampleBlock]: {
            example: [
                { [Avatar]: {
                    src: placeholder('M'),
                    alt: 'mdo',
                    style: { '--bs-avatar-size': '8rem' },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function CustomSizeAvatarExample() {
                    this.view(() => [
                        { [Avatar]: {
                            src: 'avatar.jpg',
                            alt: 'mdo',
                            style: { '--bs-avatar-size': '8rem' },
                        } },
                    ]);
                }

                export default com(CustomSizeAvatarExample);
            `
        } },
    ]);
}

export default com(Sizes);
