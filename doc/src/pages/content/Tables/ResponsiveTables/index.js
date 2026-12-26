import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {wideTable} from "../helpers.js";

const breakpoints = ['sm', 'md', 'lg', 'xl', '2xl'];

function ResponsiveTables() {
    this.view(() => [
        { h3: { _: 'Responsive tables' } },
        { p: { _: 'Set responsive to true to wrap the table with .table-responsive for horizontal scrolling at every viewport. Use a responsive object such as { md: true } to make the table responsive up to a breakpoint.' } },
        { p: { _: 'The .table-responsive wrapper also provides the container query context for stacked tables. Responsive wrappers use overflow-y: hidden, which can clip content outside the table.' } },
        { h4: { _: 'Always responsive' } },
        { p: { _: 'Use responsive: true for horizontally scrolling tables at all breakpoints.' } },
        { [ExampleBlock]: {
            example: [wideTable({ table: { responsive: true } })],
            code: `
                import com from "@xso/com";

                import {Table} from "@xso/ui";

                function ResponsiveTableExample() {
                    this.view(() => [
                        { [Table]: { responsive: true, columns, dataSource } },
                    ]);
                }

                export default com(ResponsiveTableExample);
            `
        } },
        { h4: { _: 'Breakpoint specific' } },
        { p: { _: 'Pass a breakpoint key in the responsive object to enable horizontal scrolling only below that breakpoint.' } },
        ...breakpoints.map((breakpoint) => ({
            [ExampleBlock]: {
                example: [wideTable({ table: { responsive: { [breakpoint]: true } } })],
                code: `
                    import com from "@xso/com";

                    import {Table} from "@xso/ui";

                    function ResponsiveTableExample() {
                        this.view(() => [
                            { [Table]: {
                                responsive: { ${breakpoint}: true },
                                columns,
                                dataSource,
                            } },
                        ]);
                    }

                    export default com(ResponsiveTableExample);
                `
            }
        })),
    ]);
}

export default com(ResponsiveTables);
