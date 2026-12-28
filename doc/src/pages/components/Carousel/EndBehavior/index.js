import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H5} from "@xso/ui";
import {standardSlides} from "../helpers";

function endExample(id, title, ends) {
    return { [ExampleBlock]: {
        example: [
            { [Carousel]: { id, ends, _: [
                { div: { class: 'd-flex justify-content-between align-items-center', _: [
                    { [H5]: { class: 'mb-0', _: title } },
                    { div: { _: [
                        { [Carousel.Control]: { target: `#${id}`, direction: 'prev', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                        { [Carousel.Control]: { target: `#${id}`, direction: 'next', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                    ] } },
                ] } },
                { [Carousel.Inner]: { class: 'rounded-5', _: standardSlides() } },
            ] } },
        ],
        code: `
            import com from "@xso/com";

            import {Carousel, H5} from "@xso/ui";

            function CarouselEndsExample() {
                this.view(() => [
                    { [Carousel]: { id: '${id}', ends: '${ends}', _: [
                        { div: { class: 'd-flex justify-content-between align-items-center', _: [
                            { [H5]: { class: 'mb-0', _: '${title}' } },
                            { div: { _: [
                                { [Carousel.Control]: { target: '#${id}', direction: 'prev' } },
                                { [Carousel.Control]: { target: '#${id}', direction: 'next' } },
                            ] } },
                        ] } },
                        { [Carousel.Inner]: { class: 'rounded-5', _: [
                            { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                            { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                            { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100 rounded-5' } } } },
                        ] } },
                    ] } },
                ]);
            }

            export default com(CarouselEndsExample);
        `
    } };
}

function EndBehavior() {
    this.view(() => [
        { h3: { _: 'End behavior' } },
        { p: { _: 'Set ends to loop, wrap, or stop to control what happens at the first and last slide.' } },
        { h4: { _: 'Loop (default)' } },
        { p: { _: 'Loop scrolls seamlessly past the ends for single-slide carousels. Multi-item, peek, centered, and variable-width layouts fall back to wrap.' } },
        { ...endExample('carouselEndsLoop', 'Loop', 'loop') },
        { h4: { _: 'Wrap' } },
        { p: { _: 'Wrap jumps from the last slide back to the first, and vice versa.' } },
        { ...endExample('carouselEndsWrap', 'Wrap around', 'wrap') },
        { h4: { _: 'Stop' } },
        { p: { _: 'Stop hard-stops at the first and last slide and disables the matching control on button elements.' } },
        { ...endExample('carouselEndsStop', 'Stop at the ends', 'stop') },
    ]);
}

export default com(EndBehavior);
