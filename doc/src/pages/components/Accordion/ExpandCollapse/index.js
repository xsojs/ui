import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Accordion, Button} from "@xso/ui";
import {item} from "../helpers";

function ExpandCollapse() {
    const expanded = this.state(null);
    const labels = ['Accordion Item #1', 'Accordion Item #2', 'Accordion Item #3'];
    const bodies = [
        'This is the first item’s accordion body. Use Expand all to open every item.',
        'This is the second item’s accordion body. Collapse all closes every item.',
        'This is the third item’s accordion body.',
    ];
    this.view(() => {
        const isOpen = (index) => expanded.val === null ? index === 0 : expanded.val;
        return [
            { h3: { _: 'Expand & collapse all' } },
            { p: { _: 'Use state and the open prop to expand or collapse all items together.' } },
            { [ExampleBlock]: {
                example: [
                    { [Button]: {
                        mode: 'subtle',
                        size: 'sm',
                        theme: 'secondary',
                        class: 'mb-3',
                        ariaExpanded: expanded.val === true,
                        onClick: () => {
                            expanded.$val = expanded.val === true ? false : true;
                        },
                        _: expanded.val === true ? 'Collapse all' : 'Expand all',
                    } },
                    { [Accordion]: { small: true, _: labels.map((label, index) => ({
                        ...item(label, bodies[index], { open: isOpen(index) }),
                    })) } },
                ],
                code: `
                    import com from "@xso/com";

                    import {Accordion, Button} from "@xso/ui";

                    function ExpandCollapseExample() {
                        const expanded = this.state(null);
                        this.view(() => [
                            { [Button]: {
                                mode: 'subtle',
                                size: 'sm',
                                theme: 'secondary',
                                ariaExpanded: expanded.val === true,
                                onClick: () => { expanded.$val = expanded.val === true ? false : true; },
                                _: expanded.val === true ? 'Collapse all' : 'Expand all',
                            } },
                            { [Accordion]: { small: true, _: [
                                { [Accordion.Item]: { open: expanded.val !== false, _: [
                                    { [Accordion.Header]: { _: 'Accordion Item #1' } },
                                    { [Accordion.Body]: { _: 'First item body.' } },
                                ] } },
                                { [Accordion.Item]: { open: expanded.val === true, _: [
                                    { [Accordion.Header]: { _: 'Accordion Item #2' } },
                                    { [Accordion.Body]: { _: 'Second item body.' } },
                                ] } },
                            ] } },
                        ]);
                    }

                    export default com(ExpandCollapseExample);
                `
            } },
        ];
    });
}

export default com(ExpandCollapse);
