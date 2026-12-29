import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Button, Popover} from "@xso/ui";

function CustomPopover() {
    this.view(() => [
        { h3: { _: 'Custom popover' } },
        { p: { _: 'Set customClass to add classes to the popover element when shown. Use a custom class to scope overrides of the popover CSS variables for a custom appearance.' } },
        { [ExampleBlock]: {
            example: [
                { [Popover]: {
                    customClass: 'shadow-lg',
                    placement: 'right',
                    title: 'Custom popover',
                    content: 'This popover uses a custom class and CSS variables for theming.',
                    _: { [Button]: {
                        mode: 'solid',
                        theme: 'secondary',
                        _: 'Custom popover',
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Button, Popover} from "@xso/ui";

                function PopoverCustomExample() {
                    this.view(() => [
                        { [Popover]: {
                            customClass: 'shadow-lg',
                            placement: 'right',
                            title: 'Custom popover',
                            content: 'This popover uses a custom class and CSS variables for theming.',
                            _: { [Button]: {
                                mode: 'solid',
                                theme: 'secondary',
                                _: 'Custom popover',
                            } },
                        } },
                    ]);
                }

                export default com(PopoverCustomExample);
            `
        } },
    ]);
}

export default com(CustomPopover);
