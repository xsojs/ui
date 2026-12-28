import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {imageSlides} from "../helpers";

function IndividualIntervals() {
    this.view(() => [
        { h4: { _: 'Individual intervals' } },
        { p: { _: 'Set interval on each Carousel.Item to change the delay between slides. The indicator progress fill matches each slide’s interval.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExampleInterval', autoplay: true, _: [
                    { [Carousel.Inner]: { class: 'rounded-5', _: imageSlides(
                        ['First: 2 seconds', 'Second: 4 seconds', 'Third: 6 seconds'],
                        {
                            imageClass: 'w-100',
                            interval: [2000, 4000, 6000],
                        },
                    ) } },
                    { div: { class: 'd-flex justify-content-between align-items-center mt-3', _: [
                        { [Carousel.Indicators]: { count: 3, target: '#carouselExampleInterval', active: 0 } },
                        { [Carousel.PlayPause]: { target: '#carouselExampleInterval' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselIntervalExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExampleInterval', autoplay: true, _: [
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, interval: 2000, _: { img: { src: 'slide-1.jpg', alt: 'First: 2 seconds', class: 'd-block w-100' } } } },
                                { [Carousel.Item]: { interval: 4000, _: { img: { src: 'slide-2.jpg', alt: 'Second: 4 seconds', class: 'd-block w-100' } } } },
                                { [Carousel.Item]: { interval: 6000, _: { img: { src: 'slide-3.jpg', alt: 'Third: 6 seconds', class: 'd-block w-100' } } } },
                            ] } },
                            { div: { class: 'd-flex justify-content-between align-items-center mt-3', _: [
                                { [Carousel.Indicators]: { count: 3, target: '#carouselExampleInterval', active: 0 } },
                                { [Carousel.PlayPause]: { target: '#carouselExampleInterval' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselIntervalExample);
            `
        } },
    ]);
}

export default com(IndividualIntervals);
