import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

const placements = [
    { placement: 'left', label: 'Popover on left', content: 'Left popover' },
    { placement: 'top', label: 'Popover on top', content: 'Top popover' },
    { placement: 'bottom', label: 'Popover on bottom', content: 'Bottom popover' },
    { placement: 'right', label: 'Popover on right', content: 'Right popover' },
];

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Set placement to top, right, bottom, or left. Physical directions are mirrored when using Bootstrap in RTL layouts. Set container to "body" when needed to avoid clipping or parent style conflicts.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: placements.map(({ placement, label, content }) => ({
                    [Popover]: {
                        placement,
                        container: 'body',
                        content,
                        _: { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            _: label,
                        } },
                    },
                })) } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverPlacementExample() {
                    this.view(() => [
                        { [Popover]: {
                            placement: 'left',
                            container: 'body',
                            content: 'Left popover',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Popover on left' } },
                        } },
                        { [Popover]: {
                            placement: 'top',
                            container: 'body',
                            content: 'Top popover',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Popover on top' } },
                        } },
                        { [Popover]: {
                            placement: 'bottom',
                            container: 'body',
                            content: 'Bottom popover',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Popover on bottom' } },
                        } },
                        { [Popover]: {
                            placement: 'right',
                            container: 'body',
                            content: 'Right popover',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Popover on right' } },
                        } },
                    ]);
                }

                export default com(PopoverPlacementExample);
            `
        } },
    ]);
}

export default com(Placement);
