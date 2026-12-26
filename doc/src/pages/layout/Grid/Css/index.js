import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { p: { _: 'Bootstrap’s grid classes are generated from Sass variables and mixins. XSO maps those classes to component props, so most layouts can be built without writing custom grid CSS.' } },
        { h4: { _: 'Sass variables' } },
        { p: { _: 'Bootstrap defines the number of columns, gutter sizes, breakpoints, and container widths with Sass variables and maps.' } },
        { h4: { _: 'Sass mixins' } },
        { p: { _: 'Bootstrap mixins generate semantic container, row, and column styles. Use Container, Row, and Col when you want the predefined responsive classes.' } },
        { h4: { _: 'Example usage' } },
        { p: { _: 'A custom Sass layout can combine make-container, make-row, and make-col. In XSO, pass span and responsive props to Col to create the same responsive column spans.' } },
        { [ExampleBlock]: {
            example: [
                { div: {
                    style: { maxWidth: '800px', margin: '0 auto' },
                    _: { div: {
                        style: { display: 'flex', flexWrap: 'wrap', gap: '1.5rem' },
                        _: [
                            { div: {
                                class: 'col-12 sm:col-6 lg:col-8',
                                style: { textAlign: 'center', border: '1px solid #22f', background: '#114', padding: '1rem' },
                                _: 'Main content',
                            } },
                            { div: {
                                class: 'col-12 sm:col-6 lg:col-4',
                                style: { textAlign: 'center', border: '1px solid #22f', background: '#114', padding: '1rem' },
                                _: 'Secondary content',
                            } },
                        ],
                    } },
                } },
            ],
            code: `
                import com from "@xso/com";

                function CustomGridExample() {
                    this.view(() => [
                        { div: {
                            style: { maxWidth: '800px', margin: '0 auto' },
                            _: { div: {
                                style: { display: 'flex', flexWrap: 'wrap', gap: '1.5rem' },
                                _: [
                                    { div: { class: 'col-12 sm:col-6 lg:col-8', _: 'Main content' } },
                                    { div: { class: 'col-12 sm:col-6 lg:col-4', _: 'Secondary content' } },
                                ],
                            } },
                        } },
                    ]);
                }

                export default com(CustomGridExample);
            `
        } },
        { h4: { _: 'Customizing the grid' } },
        { p: { _: 'Change Sass variables to customize the number of columns or gutter sizes, and edit the breakpoint and container maps to change the grid tiers.' } },
        { h4: { _: 'Columns and gutters' } },
        { p: { _: 'Column count and gutters are controlled by Bootstrap Sass variables. In XSO, use Row gutter props and Col span or responsive props.' } },
        { h4: { _: 'Grid tiers' } },
        { p: { _: 'Bootstrap supports six default grid tiers: xs, sm, md, lg, xl, and 2xl. XSO exposes each tier as a Col prop or responsive object key.' } },
    ]);
}

export default com(Css);
