import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Abbr} from "@xso/ui";

function Abbreviations() {
    this.view(() => [
        { h3: { _: 'Abbreviations' } },
        { p: { _: 'Use Abbr with a title to show the expanded version on hover. Set initialism to true for a smaller uppercase style.' } },
        { [ExampleBlock]: {
            example: [
                { p: { _: { [Abbr]: { title: 'attribute', _: 'attr' } } } },
                { p: { _: { [Abbr]: { title: 'HyperText Markup Language', initialism: true, _: 'HTML' } } } },
            ],
            code: `
                import com from "@xso/com";

                import {Abbr} from "@xso/ui";

                function AbbrExample() {
                    this.view(() => [
                        { p: { _: { [Abbr]: { title: 'attribute', _: 'attr' } } } },
                        { p: { _: { [Abbr]: {
                            title: 'HyperText Markup Language',
                            initialism: true,
                            _: 'HTML',
                        } } } },
                    ]);
                }

                export default com(AbbrExample);
            `
        } },
    ]);
}

export default com(Abbreviations);
