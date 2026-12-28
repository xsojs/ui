import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel} from "@xso/ui";
import {standardSlides} from "../helpers";

function OverlayControls() {
    this.view(() => [
        { h4: { _: 'Overlay controls' } },
        { p: { _: 'Set overlay to true and wrap controls in Carousel.OverlayControls to place them over the bottom of the slides.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExample', overlay: true, _: [
                    { [Carousel.Inner]: { class: 'rounded-5', _: standardSlides() } },
                    { [Carousel.OverlayControls]: { _: [
                        { div: { _: [
                            { [Carousel.Control]: {
                                target: '#carouselExample',
                                direction: 'prev',
                                mode: 'subtle',
                                theme: 'secondary',
                            } },
                            { [Carousel.Control]: {
                                target: '#carouselExample',
                                direction: 'next',
                                mode: 'subtle',
                                theme: 'secondary',
                            } },
                        ] } },
                        { [Carousel.Indicators]: { count: 3, target: '#carouselExample', active: 0 } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselOverlayExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExample', overlay: true, _: [
                            { [Carousel.Inner]: { class: 'rounded-5', _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100' } } } },
                            ] } },
                            { [Carousel.OverlayControls]: { _: [
                                { div: { _: [
                                    { [Carousel.Control]: { target: '#carouselExample', direction: 'prev', mode: 'subtle', theme: 'secondary' } },
                                    { [Carousel.Control]: { target: '#carouselExample', direction: 'next', mode: 'subtle', theme: 'secondary' } },
                                ] } },
                                { [Carousel.Indicators]: { count: 3, target: '#carouselExample', active: 0 } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselOverlayExample);
            `
        } },
    ]);
}

export default com(OverlayControls);
