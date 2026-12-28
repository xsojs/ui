import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, H5} from "@xso/ui";
import {imageSlides} from "../helpers";

function Peeking() {
    this.view(() => [
        { h4: { _: 'Peeking' } },
        { p: { _: 'Set itemsPeek to reveal a sliver of the previous and next slides.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselPeek', itemsPeek: '3rem', itemsGap: '1rem', ends: 'stop', _: [
                    { div: { class: 'd-flex justify-content-between align-items-center', _: [
                        { [H5]: { class: 'mb-0', _: 'Peek the neighbors' } },
                        { div: { _: [
                            { [Carousel.Control]: { target: '#carouselPeek', direction: 'prev', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                            { [Carousel.Control]: { target: '#carouselPeek', direction: 'next', style: { '--bs-carousel-control-icon-width': '1rem' } } },
                        ] } },
                    ] } },
                    { [Carousel.Inner]: { _: imageSlides(['First slide','Second slide','Third slide','Fourth slide','Fifth slide'], {
                        width: 800,
                        height: 300,
                        imageClass: 'w-100 rounded-5',
                    }) } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel, H5} from "@xso/ui";

                function CarouselPeekExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselPeek', itemsPeek: '3rem', itemsGap: '1rem', ends: 'stop', _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselPeekExample);
            `
        } },
    ]);
}

export default com(Peeking);
