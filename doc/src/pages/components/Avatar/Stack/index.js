import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Avatar} from "@xso/ui";
import {placeholder} from "../placeholder";

function avatars(count = 3) {
    return Array.from({ length: count }, () => ({
        [Avatar]: { src: placeholder('M'), alt: 'mdo' },
    }));
}

function countStack(size = null) {
    return { [Avatar.Stack]: {
        ...(size ? { size } : {}),
        _: [
            ...avatars(3),
            { [Avatar]: { theme: 'secondary', _: '+5' } },
        ],
    } };
}

function Stack() {
    this.view(() => [
        { h3: { _: 'Avatar stack' } },
        { p: { _: 'Use Avatar.Stack to group avatars with an overlapping effect.' } },
        { [ExampleBlock]: {
            example: [
                { [Avatar.Stack]: { _: avatars(5) } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarStackExample() {
                    this.view(() => [
                        { [Avatar.Stack]: { _: [
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                        ] } },
                    ]);
                }

                export default com(AvatarStackExample);
            `
        } },
        { h4: { _: 'Stack with sizes' } },
        { p: { _: 'Set size on Avatar.Stack to apply the size to its avatars.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'vstack align-items-start gap-3', _: [
                    { [Avatar.Stack]: { size: 'xs', _: avatars(3) } },
                    { [Avatar.Stack]: { size: 'sm', _: avatars(3) } },
                    { [Avatar.Stack]: { _: avatars(3) } },
                    { [Avatar.Stack]: { size: 'lg', _: avatars(3) } },
                    { [Avatar.Stack]: { size: 'xl', _: avatars(3) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarStackSizesExample() {
                    this.view(() => [
                        { [Avatar.Stack]: { size: 'xs', _: [
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                        ] } },
                        { [Avatar.Stack]: { size: 'xl', _: [
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                        ] } },
                    ]);
                }

                export default com(AvatarStackSizesExample);
            `
        } },
        { h4: { _: 'Stack with count' } },
        { p: { _: 'Combine image avatars with an initials avatar to show the number of additional users.' } },
        { [ExampleBlock]: {
            example: [countStack()],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarStackCountExample() {
                    this.view(() => [
                        { [Avatar.Stack]: { _: [
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                            { [Avatar]: { theme: 'secondary', _: '+5' } },
                        ] } },
                    ]);
                }

                export default com(AvatarStackCountExample);
            `
        } },
        { [ExampleBlock]: {
            example: [countStack('xl')],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function LargeAvatarStackCountExample() {
                    this.view(() => [
                        { [Avatar.Stack]: { size: 'xl', _: [
                            { [Avatar]: { src: 'avatar.jpg', alt: 'mdo' } },
                            { [Avatar]: { theme: 'secondary', _: '+5' } },
                        ] } },
                    ]);
                }

                export default com(LargeAvatarStackCountExample);
            `
        } },
    ]);
}

export default com(Stack);
