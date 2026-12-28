import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H3, Button} from "@xso/ui";

function CustomContent() {
    this.view(() => [
        { h4: { _: 'Custom content' } },
        { p: { _: 'Carousel.Item can contain any markup. Use utilities or custom CSS to size and design each slide.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExampleContent', _: [
                    { [Carousel.Inner]: { class: 'rounded-5', _: [
                        { [Carousel.Item]: { active: true, _: { div: {
                            class: 'd-flex flex-column justify-content-center bg-subtle-primary p-9 bg-1 rounded-5',
                            style: { minHeight: '320px' },
                            _: [
                                { [H3]: { _: 'Build anything' } },
                                { p: { class: 'fg-emphasis-secondary mb-3', _: 'Compose slides from your own markup—text, buttons, cards, or media.' } },
                                { div: { _: { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Get started' } } } },
                            ],
                        } } } },
                        { [Carousel.Item]: { _: { div: {
                            class: 'd-flex flex-column justify-content-center text-center bg-subtle-success p-9 bg-2 rounded-5',
                            style: { minHeight: '320px' },
                            _: [
                                { [H3]: { _: 'Style it your way' } },
                                { p: { class: 'fg-emphasis-secondary mb-3', _: 'Use utilities or custom CSS to size and theme each slide however you need.' } },
                                { div: { _: { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'success', _: 'Learn more' } } } },
                            ],
                        } } } },
                        { [Carousel.Item]: { _: { div: {
                            class: 'd-flex flex-column justify-content-center text-end bg-subtle-warning p-9 bg-3 rounded-5',
                            style: { minHeight: '320px' },
                            _: [
                                { [H3]: { _: 'Mix and match' } },
                                { p: { class: 'fg-emphasis-secondary mb-3', _: 'Combine custom content with controls, indicators, and the overlay layout.' } },
                                { div: { _: { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'inverse', _: 'Browse examples' } } } },
                            ],
                        } } } },
                    ] } },
                    { div: { class: 'd-flex justify-content-center gap-2', _: [
                        { [Carousel.Control]: {
                            target: '#carouselExampleContent',
                            direction: 'prev',
                            style: { '--bs-carousel-control-icon-width': '1rem' },
                        } },
                        { [Carousel.Control]: {
                            target: '#carouselExampleContent',
                            direction: 'next',
                            style: { '--bs-carousel-control-icon-width': '1rem' },
                        } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel, H3, Button} from "@xso/ui";

                function CarouselCustomContentExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExampleContent', _: [
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, _: { div: {
                                    class: 'd-flex flex-column justify-content-center bg-subtle-primary p-9 bg-1 rounded-5',
                                    style: { minHeight: '320px' },
                                    _: [
                                        { [H3]: { _: 'Build anything' } },
                                        { p: { _: 'Compose slides from your own markup...' } },
                                        { [Button]: { tag: 'a', href: '#', mode: 'solid', theme: 'primary', _: 'Get started' } },
                                    ],
                                } } } },
                            ] } },
                            { div: { class: 'd-flex justify-content-center gap-2', _: [
                                { [Carousel.Control]: { target: '#carouselExampleContent', direction: 'prev' } },
                                { [Carousel.Control]: { target: '#carouselExampleContent', direction: 'next' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselCustomContentExample);
            `
        } },
    ]);
}

export default com(CustomContent);
