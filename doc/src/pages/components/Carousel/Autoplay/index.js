import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {standardSlides} from "../helpers";

function Autoplay() {
    this.view(() => [
        { h3: { _: 'Autoplay' } },
        { p: { _: 'Set autoplay to true to cycle the carousel automatically on load. Autoplay pauses on hover and stops when the visitor takes control. Include a Carousel.PlayPause control for accessibility.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExampleAutoplaying', autoplay: true, _: [
                    { [Carousel.Inner]: { _: standardSlides() } },
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { [Carousel.Indicators]: { count: 3, target: '#carouselExampleAutoplaying', active: 0 } },
                        { div: { _: [
                            { [Carousel.PlayPause]: { target: '#carouselExampleAutoplaying' } },
                            { [Carousel.Control]: { target: '#carouselExampleAutoplaying', direction: 'prev' } },
                            { [Carousel.Control]: { target: '#carouselExampleAutoplaying', direction: 'next' } },
                        ] } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselAutoplayExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExampleAutoplaying', autoplay: true, _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                            { div: { class: 'd-flex justify-content-between align-items-center', _: [
                                { [Carousel.Indicators]: { count: 3, target: '#carouselExampleAutoplaying', active: 0 } },
                                { div: { _: [
                                    { [Carousel.PlayPause]: { target: '#carouselExampleAutoplaying' } },
                                    { [Carousel.Control]: { target: '#carouselExampleAutoplaying', direction: 'prev' } },
                                    { [Carousel.Control]: { target: '#carouselExampleAutoplaying', direction: 'next' } },
                                ] } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselAutoplayExample);
            `
        } },
    ]);
}

export default com(Autoplay);
