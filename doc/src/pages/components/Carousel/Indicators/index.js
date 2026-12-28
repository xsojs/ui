import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {standardSlides} from "../helpers";

function Indicators() {
    this.view(() => [
        { h4: { _: 'Indicators' } },
        { p: { _: 'Use Carousel.Indicators with count, target, and active to generate indicator buttons. Place them wherever you need.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselStackedIndicators', _: [
                    { [Carousel.Inner]: { class: 'rounded-5', _: standardSlides() } },
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { div: { _: [
                            { [Carousel.Control]: { target: '#carouselStackedIndicators', direction: 'prev' } },
                            { [Carousel.Control]: { target: '#carouselStackedIndicators', direction: 'next' } },
                        ] } },
                        { [Carousel.Indicators]: { count: 3, target: '#carouselStackedIndicators', active: 0 } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselIndicatorsExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselStackedIndicators', _: [
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                            { div: { class: 'd-flex justify-content-between align-items-center', _: [
                                { div: { _: [
                                    { [Carousel.Control]: { target: '#carouselStackedIndicators', direction: 'prev' } },
                                    { [Carousel.Control]: { target: '#carouselStackedIndicators', direction: 'next' } },
                                ] } },
                                { [Carousel.Indicators]: { count: 3, target: '#carouselStackedIndicators', active: 0 } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselIndicatorsExample);
            `
        } },
    ]);
}

export default com(Indicators);
