import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H5} from "@xso/ui";
import {standardSlides} from "../helpers";

function TopControls() {
    this.view(() => [
        { h4: { _: 'Top controls' } },
        { p: { _: 'Place Carousel.Control buttons anywhere around Carousel.Inner. Set target to the carousel id.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselStacked', _: [
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { [H5]: { class: 'mb-0', _: 'Top controls' } },
                        { div: { _: [
                            { [Carousel.Control]: { target: '#carouselStacked', direction: 'prev' } },
                            { [Carousel.Control]: { target: '#carouselStacked', direction: 'next' } },
                        ] } },
                    ] } },
                    { [Carousel.Inner]: { class: 'rounded-5', _: standardSlides() } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel, H5, Image} from "@xso/ui";

                function CarouselTopControlsExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselStacked', _: [
                            { div: { class: 'd-flex justify-content-between align-items-center', _: [
                                { [H5]: { class: 'mb-0', _: 'Top controls' } },
                                { div: { _: [
                                    { [Carousel.Control]: { target: '#carouselStacked', direction: 'prev' } },
                                    { [Carousel.Control]: { target: '#carouselStacked', direction: 'next' } },
                                ] } },
                            ] } },
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, _: { [Image]: { src: 'slide-1.jpg', alt: 'First slide', block: true, class: 'w-100' } } } },
                                { [Carousel.Item]: { _: { [Image]: { src: 'slide-2.jpg', alt: 'Second slide', block: true, class: 'w-100' } } } },
                                { [Carousel.Item]: { _: { [Image]: { src: 'slide-3.jpg', alt: 'Third slide', block: true, class: 'w-100' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselTopControlsExample);
            `
        } },
    ]);
}

export default com(TopControls);
