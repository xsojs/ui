import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {standardSlides} from "../helpers";

function BottomControls() {
    this.view(() => [
        { h4: { _: 'Bottom controls' } },
        { p: { _: 'Place controls below Carousel.Inner for a simpler stacked layout.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselStackedBottom', _: [
                    { [Carousel.Inner]: { class: 'rounded-5', _: standardSlides() } },
                    { div: { _: [
                        { [Carousel.Control]: { target: '#carouselStackedBottom', direction: 'prev' } },
                        { [Carousel.Control]: { target: '#carouselStackedBottom', direction: 'next' } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselBottomControlsExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselStackedBottom', _: [
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                            { div: { _: [
                                { [Carousel.Control]: { target: '#carouselStackedBottom', direction: 'prev' } },
                                { [Carousel.Control]: { target: '#carouselStackedBottom', direction: 'next' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselBottomControlsExample);
            `
        } },
    ]);
}

export default com(BottomControls);
