import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {standardSlides} from "../helpers";

function Crossfade() {
    this.view(() => [
        { h4: { _: 'Crossfade' } },
        { p: { _: 'Set fade to true to animate slides with a fade transition instead of a slide. For text-only slides, add a background utility or custom CSS.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExampleFade', fade: true, _: [
                    { [Carousel.Inner]: { _: standardSlides() } },
                    { div: { _: [
                        { [Carousel.Control]: { target: '#carouselExampleFade', direction: 'prev' } },
                        { [Carousel.Control]: { target: '#carouselExampleFade', direction: 'next' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselFadeExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExampleFade', fade: true, _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                            { div: { _: [
                                { [Carousel.Control]: { target: '#carouselExampleFade', direction: 'prev' } },
                                { [Carousel.Control]: { target: '#carouselExampleFade', direction: 'next' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselFadeExample);
            `
        } },
    ]);
}

export default com(Crossfade);
