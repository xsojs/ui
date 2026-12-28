import com from '@xso/com';
import ExampleBlock from "../../../../components/ExampleBlock/index.js";
import {Carousel, Image} from "@xso/ui";
import {placeholder} from "../helpers";

function darkSlides() {
    const labels = ['First slide', 'Second slide', 'Third slide'];
    const backgrounds = ['#f5f5f5', '#eee', '#e5e5e5'];
    const colors = ['#aaa', '#bbb', '#999'];
    return labels.map((label, index) => ({
        [Carousel.Item]: {
            active: index === 0,
            _: [
                { [Image]: {
                    src: placeholder(800, 400, label, backgrounds[index], colors[index]),
                    alt: label,
                    width: 800,
                    height: 400,
                    block: true,
                    class: 'w-100 rounded-5',
                } },
            ],
        },
    }));
}

function DarkCarousel() {
    this.view(() => [
        { h3: { _: 'Dark carousel' } },
        { p: { _: 'Set dark to true to add data-bs-theme dark for darker controls and indicators. This is most useful with overlay carousels on light slide backgrounds.' } },
        { [ExampleBlock]: {
            example: [
                { [Carousel]: { id: 'carouselExampleDark', overlay: true, dark: true, _: [
                    { [Carousel.Inner]: { _: darkSlides() } },
                    { [Carousel.OverlayControls]: { _: [
                        { [Carousel.Control]: {
                            target: '#carouselExampleDark',
                            direction: 'prev',
                            mode: 'subtle',
                            theme: 'secondary',
                        } },
                        { [Carousel.Indicators]: { count: 3, target: '#carouselExampleDark', active: 0 } },
                        { [Carousel.Control]: {
                            target: '#carouselExampleDark',
                            direction: 'next',
                            mode: 'subtle',
                            theme: 'secondary',
                        } },
                    ] } },
                ] } },
            ],
            code: `
                import com from "@xso/com";

                import {Carousel} from "@xso/ui";

                function CarouselDarkExample() {
                    this.view(() => [
                        { [Carousel]: { id: 'carouselExampleDark', overlay: true, dark: true, _: [
                            { [Carousel.Inner]: { _: [
                                { [Carousel.Item]: { active: true, _: { img: { src: 'slide-1.jpg', alt: 'First slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-2.jpg', alt: 'Second slide', class: 'd-block w-100 rounded-5' } } } },
                                { [Carousel.Item]: { _: { img: { src: 'slide-3.jpg', alt: 'Third slide', class: 'd-block w-100 rounded-5' } } } },
                            ] } },
                            { [Carousel.OverlayControls]: { _: [
                                { [Carousel.Control]: { target: '#carouselExampleDark', direction: 'prev', mode: 'subtle', theme: 'secondary' } },
                                { [Carousel.Indicators]: { count: 3, target: '#carouselExampleDark', active: 0 } },
                                { [Carousel.Control]: { target: '#carouselExampleDark', direction: 'next', mode: 'subtle', theme: 'secondary' } },
                            ] } },
                        ] } },
                    ]);
                }

                export default com(CarouselDarkExample);
            `
        } },
    ]);
}

export default com(DarkCarousel);
