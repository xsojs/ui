import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Container, Row, Col} from "@xso/ui";

function NoGutters() {
    this.view(() => [
        { h3: { _: 'No gutters' } },
        { p: { _: 'Set noGutters to true, or set gutters to 0, to remove horizontal and vertical gaps. Column widths and offsets adjust to the zero gap.' } },
        { [ExampleBlock]: {
            example: [
                { [Container]: {
                    class: 'text-center',
                    _: { [Row]: {
                        noGutters: true,
                        class: 'border',
                        _: [
                            { [Col]: { sm: 6, md: 8, class: 'border p-2', _: '.sm:col-6 .md:col-8' } },
                            { [Col]: { span: 6, md: 4, class: 'border p-2', _: '.col-6 .md:col-4' } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                import {Container, Row, Col} from "@xso/ui";

                function NoGutters() {
                    this.view(() => [
                        { [Container]: {
                            _: { [Row]: { noGutters: true, _: [
                                { [Col]: { sm: 6, md: 8, _: '.sm:col-6 .md:col-8' } },
                                { [Col]: { span: 6, md: 4, _: '.col-6 .md:col-4' } },
                            ] } },
                        } },
                    ]);
                }

                export default com(NoGutters);
            `
        } },
    ]);
}

export default com(NoGutters);
