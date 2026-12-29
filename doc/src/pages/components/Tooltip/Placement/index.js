import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

const placements = [
    { placement: 'left', label: 'Tooltip on left' },
    { placement: 'top', label: 'Tooltip on top' },
    { placement: 'bottom', label: 'Tooltip on bottom' },
    { placement: 'right', label: 'Tooltip on right' },
];

function Placement() {
    this.view(() => [
        { h3: { _: 'Placement' } },
        { p: { _: 'Set placement to top, right, bottom, or left. Directions are mirrored when using Bootstrap in RTL layouts. Set container to "body" when needed to avoid clipping or parent style conflicts.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: placements.map(({ placement, label }) => ({
                    [Tooltip]: {
                        placement,
                        container: 'body',
                        title: label,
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

                import {Button, Tooltip} from "@xso/ui";

                function TooltipPlacementExample() {
                    this.view(() => [
                        { [Tooltip]: {
                            placement: 'left',
                            container: 'body',
                            title: 'Tooltip on left',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Tooltip on left' } },
                        } },
                        { [Tooltip]: {
                            placement: 'top',
                            container: 'body',
                            title: 'Tooltip on top',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Tooltip on top' } },
                        } },
                        { [Tooltip]: {
                            placement: 'bottom',
                            container: 'body',
                            title: 'Tooltip on bottom',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Tooltip on bottom' } },
                        } },
                        { [Tooltip]: {
                            placement: 'right',
                            container: 'body',
                            title: 'Tooltip on right',
                            _: { [Button]: { mode: 'solid', theme: 'secondary', _: 'Tooltip on right' } },
                        } },
                    ]);
                }

                export default com(TooltipPlacementExample);
            `
        } },
    ]);
}

export default com(Placement);
