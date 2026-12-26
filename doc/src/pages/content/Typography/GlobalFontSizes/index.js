import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";

function GlobalFontSizes() {
    this.view(() => [
        { h3: { _: 'Global font sizes' } },
        { p: { _: 'Use the .fs-* classes to apply Bootstrap’s responsive font-size scale. The classes read the global font-size CSS variables.' } },
        { [ExampleBlock]: {
            example: [
                { div: { class: 'fs-xs', _: '.fs-xs' } },
                { div: { class: 'fs-sm', _: '.fs-sm' } },
                { div: { class: 'fs-md', _: '.fs-md' } },
                { div: { class: 'fs-lg', _: '.fs-lg' } },
                { div: { class: 'fs-xl', _: '.fs-xl' } },
                { div: { class: 'fs-2xl', _: '.fs-2xl' } },
                { div: { class: 'fs-3xl', _: '.fs-3xl' } },
                { div: { class: 'fs-4xl', _: '.fs-4xl' } },
                { div: { class: 'fs-5xl', _: '.fs-5xl' } },
                { div: { class: 'fs-6xl', _: '.fs-6xl' } },
            ],
            code: `
                import com from "@xso/com";

                function GlobalFontSizes() {
                    this.view(() => [
                        { div: { class: 'fs-xs', _: '.fs-xs' } },
                        { div: { class: 'fs-sm', _: '.fs-sm' } },
                        { div: { class: 'fs-md', _: '.fs-md' } },
                        { div: { class: 'fs-lg', _: '.fs-lg' } },
                        { div: { class: 'fs-xl', _: '.fs-xl' } },
                        { div: { class: 'fs-2xl', _: '.fs-2xl' } },
                        { div: { class: 'fs-3xl', _: '.fs-3xl' } },
                        { div: { class: 'fs-4xl', _: '.fs-4xl' } },
                        { div: { class: 'fs-5xl', _: '.fs-5xl' } },
                        { div: { class: 'fs-6xl', _: '.fs-6xl' } },
                    ]);
                }

                export default com(GlobalFontSizes);
            `
        } },
    ]);
}

export default com(GlobalFontSizes);
