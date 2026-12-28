import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Carousel uses native scroll-snap for sliding, dragging, momentum, and keyboard scrolling. The XSO component initializes a Bootstrap Carousel instance with a ref and changes so autoplay, controls, indicators, and active-slide syncing work.' } },
        { ul: { _: [
            { li: { _: 'Set a unique id on Carousel and matching targets on controls and indicators.' } },
            { li: { _: 'Mark one Carousel.Item with active to choose the starting slide.' } },
            { li: { _: 'Use Carousel.Inner, Carousel.Item, Carousel.Control, Carousel.Indicators, Carousel.PlayPause, and Carousel.OverlayControls to compose a carousel.' } },
            { li: { _: 'Slides do not normalize dimensions; use utilities or custom styles to size content.' } },
            { li: { _: 'Nested carousels are not supported.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
