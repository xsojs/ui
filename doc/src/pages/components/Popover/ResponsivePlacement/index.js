import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function ResponsivePlacement() {
    this.view(() => [
        { h3: { _: 'Responsive placement' } },
        { p: { _: 'Change placement at different breakpoints using responsive prefixes. The syntax is breakpoint:placement, where breakpoint is sm, md, lg, xl, or 2xl. Resize the browser to see the placement change.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2', _: [
                    { [Popover]: {
                        placement: 'top md:right lg:bottom',
                        container: 'body',
                        content: 'This popover changes placement at different breakpoints.',
                        _: { [Button]: {
                            mode: 'solid',
                            theme: 'secondary',
                            _: 'Top → md:right → lg:bottom',
                        } },
                    } },
                    { [Popover]: {
                        placement: 'left lg:top',
                        container: 'body',
                        content: 'Responsive popover placement.',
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

                import {Button, Popover} from "@xso/ui";

                function PopoverResponsivePlacementExample() {
                    this.view(() => [
                        { [Popover]: {
                            placement: 'top md:right lg:bottom',
                            container: 'body',
                            content: 'This popover changes placement at different breakpoints.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Top → md:right → lg:bottom',
                            } },
                        } },
                        { [Popover]: {
                            placement: 'left lg:top',
                            container: 'body',
                            content: 'Responsive popover placement.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Left → lg:top',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverResponsivePlacementExample);
            `
        } },
    ]);
}

export default com(ResponsivePlacement);
