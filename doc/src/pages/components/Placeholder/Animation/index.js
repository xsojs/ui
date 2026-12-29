import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Placeholder} from "@xso/ui";

function Animation() {
    this.view(() => [
        { h3: { _: 'Animation' } },
        { p: { _: 'Add placeholder-wave to a parent element for the default loading shimmer, or use placeholder-pulse for an opacity pulse. placeholder-glow remains as a compatibility alias for placeholder-pulse.' } },
        { [ExampleBlock]: {
            example: [
                { p: { class: 'placeholder-wave', _: [
                    { [Placeholder]: { class: 'col-12' } },
                ] } },
                { p: { class: 'placeholder-pulse', _: [
                    { [Placeholder]: { class: 'col-12' } },
                ] } },
                { p: { class: 'placeholder-glow', _: [
                    { [Placeholder]: { class: 'col-12' } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Placeholder} from "@xso/ui";

                function PlaceholderAnimationExample() {
                    this.view(() => [
                        { p: { class: 'placeholder-wave', _: [
                            { [Placeholder]: { class: 'col-12' } },
                        ] } },
                        { p: { class: 'placeholder-pulse', _: [
                            { [Placeholder]: { class: 'col-12' } },
                        ] } },
                        { p: { class: 'placeholder-glow', _: [
                            { [Placeholder]: { class: 'col-12' } },
                        ] } },
                    ]);
                }

                export default com(PlaceholderAnimationExample);
            `
        } },
        { h4: { _: 'Text' } },
        { p: { _: 'Add placeholder-wave to an inline element to apply the loading animation to text.' } },
        { [ExampleBlock]: {
            example: [
                { span: { class: 'placeholder-wave fg-3', _: 'Working on it…' } },
            ],
            code: `
                import com from "@xso/com";

                function PlaceholderTextAnimationExample() {
                    this.view(() => [
                        { span: { class: 'placeholder-wave fg-3', _: 'Working on it…' } },
                    ]);
                }

                export default com(PlaceholderTextAnimationExample);
            `
        } },
    ]);
}

export default com(Animation);
