import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Chips} from "@xso/ui";

function Interactive() {
    this.view(() => [
        { h3: { _: 'Interactive chips' } },
        { p: { _: 'Set tag to "button" for an action or "a" for navigation. Passing href automatically renders a link. Interactive chips show a pointer cursor and hover feedback.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex flex-wrap gap-2 align-items-center', _: [
                    { [Chips]: {
                        tag: 'button',
                        theme: 'success',
                        onClick: () => {},
                        _: 'Action chip',
                    } },
                    { [Chips]: {
                        tag: 'a',
                        href: '#multiple-value-inputs',
                        theme: 'danger',
                        _: 'Link chip',
                    } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Chips} from "@xso/ui";

                function InteractiveChipsExample() {
                    this.view(() => [
                        { [Chips]: {
                            tag: 'button',
                            theme: 'success',
                            onClick: () => console.log('Action chip clicked'),
                            _: 'Action chip',
                        } },
                        { [Chips]: {
                            tag: 'a',
                            href: '#multiple-value-inputs',
                            theme: 'danger',
                            _: 'Link chip',
                        } },
                    ]);
                }

                export default com(InteractiveChipsExample);
            `
        } },
        { p: { _: 'Keyboard focus uses the chip theme color, including on dismiss buttons. Chips without a theme use the default focus color.' } },
    ]);
}

export default com(Interactive);
