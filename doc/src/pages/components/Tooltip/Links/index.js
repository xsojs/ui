import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Tooltip} from "@xso/ui";

function link(label, title) {
    return { [Tooltip]: {
        title,
        _: { a: {
            href: '#',
            onClick: (event) => event.preventDefault(),
            _: label,
        } },
    } };
}

function Links() {
    this.view(() => [
        { h3: { _: 'Tooltips on links' } },
        { p: { _: 'Wrap inline links in Tooltip to add tooltips to links inside text. Hover or focus a link to see its tooltip.' } },
        { [ExampleBlock]: {
            example: [
                { p: { class: 'fg-3', _: [
                    'Placeholder text to demonstrate some ',
                    link('inline links', 'Default tooltip'),
                    ' with tooltips. This is now just filler, no killer. Content placed here just to mimic the presence of ',
                    link('real text', 'Another tooltip'),
                    '. And all that just to give you an idea of how tooltips would look when used in real-world situations. So hopefully you’ve now seen how ',
                    link('these tooltips on links', 'Another one here too'),
                    ' can work in practice, once you use them on ',
                    link('your own', 'The last tip!'),
                    ' site or project.',
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Tooltip} from "@xso/ui";

                function TooltipLinksExample() {
                    this.view(() => [
                        { p: { class: 'fg-3', _: [
                            'Placeholder text to demonstrate some ',
                            { [Tooltip]: {
                                title: 'Default tooltip',
                                _: { a: { href: '#', onClick: (event) => event.preventDefault(), _: 'inline links' } },
                            } },
                            ' with tooltips. Content placed here just to mimic the presence of ',
                            { [Tooltip]: {
                                title: 'Another tooltip',
                                _: { a: { href: '#', onClick: (event) => event.preventDefault(), _: 'real text' } },
                            } },
                            '.',
                        ] } },
                    ]);
                }

                export default com(TooltipLinksExample);
            `
        } },
    ]);
}

export default com(Links);
