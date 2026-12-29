import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Tooltip} from "@xso/ui";

function ResponsivePlacement() {
    this.view(() => [
        { h3: { _: 'Responsive placement' } },
        { p: { _: 'Change placement at different breakpoints using responsive prefixes. The syntax is breakpoint:placement, where breakpoint is sm, md, lg, xl, or 2xl. Resize the browser to see the placement change.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: [
                    { [Tooltip]: {
                        placement: 'top md:right lg:bottom',
                        container: 'body',
                        title: 'Responsive tooltip',
                        _: { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            _: 'Top → md:right → lg:bottom',
                        } },
                    } },
                    { [Tooltip]: {
                        placement: 'left lg:top',
                        container: 'body',
                        title: 'Responsive tooltip',
                        _: { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            _: 'Left → lg:top',
                        } },
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Tooltip} from "@xso/ui";

                function TooltipResponsivePlacementExample() {
                    this.view(() => [
                        { div: { class: 'd-flex flex-wrap gap-2', _: [
                            { [Tooltip]: {
                                placement: 'top md:right lg:bottom',
                                container: 'body',
                                title: 'Responsive tooltip',
                                _: { [Button]: {
                                    mode: 'solid',
                                    theme: 'secondary',
                                    _: 'Top → md:right → lg:bottom',
                                } },
                            } },
                            { [Tooltip]: {
                                placement: 'left lg:top',
                                container: 'body',
                                title: 'Responsive tooltip',
                                _: { [Button]: {
                                    mode: 'solid',
                                    theme: 'secondary',
                                    _: 'Left → lg:top',
                                } },
                            } },
                        ] } },
                    ]);
                }

                export default com(TooltipResponsivePlacementExample);
            `
        } },
    ]);
}

export default com(ResponsivePlacement);
