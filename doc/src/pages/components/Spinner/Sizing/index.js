import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Spinner} from "@xso/ui";

function Sizing() {
    this.view(() => [
        { h3: { _: 'Sizing' } },
        { p: { _: 'Spinners are 1em by 1em by default. Set size to sm for a smaller spinner that fits inside other components, or set width and height for custom dimensions.' } },
        { h4: { _: 'Small' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex align-items-center gap-3', _: [
                    { [Spinner]: { size: 'sm' } },
                    { [Spinner]: { type: 'grow', size: 'sm' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Spinner} from "@xso/ui";

                function SpinnerSmallExample() {
                    this.view(() => [
                        { [Spinner]: { size: 'sm' } },
                        { [Spinner]: { type: 'grow', size: 'sm' } },
                    ]);
                }

                export default com(SpinnerSmallExample);
            `
        } },
        { h4: { _: 'Custom size' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'd-flex align-items-center gap-3', _: [
                    { [Spinner]: { width: '3rem', height: '3rem' } },
                    { [Spinner]: { type: 'grow', width: '3rem', height: '3rem' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Spinner} from "@xso/ui";

                function SpinnerCustomSizeExample() {
                    this.view(() => [
                        { [Spinner]: { width: '3rem', height: '3rem' } },
                        { [Spinner]: { type: 'grow', width: '3rem', height: '3rem' } },
                    ]);
                }

                export default com(SpinnerCustomSizeExample);
            `
        } },
    ]);
}

export default com(Sizing);
