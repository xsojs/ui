import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Avatar} from "@xso/ui";
import {placeholder} from "../placeholder";

const statuses = ['online', 'offline', 'busy', 'away'];

function Status() {
    this.view(() => [
        { h3: { _: 'Status indicator' } },
        { p: { _: 'Set status to online, offline, busy, or away to add an Avatar.Status indicator. Status shapes and colors are paired with aria-label values for accessibility.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-3', _: statuses.map((status) => ({
                    [Avatar]: {
                        src: placeholder('M'),
                        alt: 'mdo',
                        status,
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarStatusExample() {
                    this.view(() => [
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo', status: 'online' } },
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo', status: 'offline' } },
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo', status: 'busy' } },
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo', status: 'away' } },
                    ]);
                }

                export default com(AvatarStatusExample);
            `
        } },
        { h4: { _: 'Status with sizes' } },
        { p: { _: 'The status indicator scales with the avatar size.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap align-items-center gap-3', _: [
                    { [Avatar]: { size: 'xs', src: placeholder('M'), alt: 'mdo', status: 'online' } },
                    { [Avatar]: { size: 'sm', src: placeholder('M'), alt: 'mdo', status: 'online' } },
                    { [Avatar]: { src: placeholder('M'), alt: 'mdo', status: 'online' } },
                    { [Avatar]: { size: 'lg', src: placeholder('M'), alt: 'mdo', status: 'online' } },
                    { [Avatar]: { size: 'xl', src: placeholder('M'), alt: 'mdo', status: 'online' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function AvatarStatusSizesExample() {
                    this.view(() => [
                        { [Avatar]: { size: 'xs', src: 'avatar.jpg', alt: 'mdo', status: 'online' } },
                        { [Avatar]: { size: 'xl', src: 'avatar.jpg', alt: 'mdo', status: 'online' } },
                    ]);
                }

                export default com(AvatarStatusSizesExample);
            `
        } },
        { p: { _: 'Use Avatar.Status directly when you need to customize the status label or place it manually.' } },
        { [ExampleBlock]: {
            example: [
                { [Avatar]: { src: placeholder('M'), alt: 'mdo', _: [
                    { [Avatar.Status]: { status: 'online', ariaLabel: 'Online now' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Avatar} from "@xso/ui";

                function CustomStatusAvatarExample() {
                    this.view(() => [
                        { [Avatar]: { src: 'avatar.jpg', alt: 'mdo', _: [
                            { [Avatar.Status]: { status: 'online', ariaLabel: 'Online now' } },
                        ] } },
                    ]);
                }

                export default com(CustomStatusAvatarExample);
            `
        } },
    ]);
}

export default com(Status);
