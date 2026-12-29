import com from '@xso/com';

function HowItWorks() {
    this.view(() => [
        { h3: { _: 'How it works' } },
        { p: { _: 'Toggler renders an element with data-bs-toggle="toggler" and maps the target, attribute, and value props to the Bootstrap Toggler data attributes. Clicking the element toggles the specified attribute value on itself or on elements matching a target selector.' } },
        { ul: { _: [
            { li: { _: 'Without target, clicking the toggler changes its own attribute. Use value for the value to toggle and attribute for the attribute name, which defaults to class.' } },
            { li: { _: 'With target, clicking the toggler applies the attribute and value found on each matching target element. Use Button with toggle: "toggler" and target, and Toggler with toggle: false on target elements to provide their value and attribute.' } },
            { li: { _: 'For classes, toggling adds the class when missing and removes it when already present. This also works when the element starts with the class.' } },
            { li: { _: 'For other attributes, toggling sets the attribute to value or removes it when it already matches. For example, value: "true" with attribute: "hidden" toggles the hidden attribute.' } },
            { li: { _: 'Toggler initializes Bootstrap Toggler instances on elements that define a value, so methods and events are available. Click triggers work through the Bootstrap data API.' } },
            { li: { _: 'Toggler refuses to toggle id, style, event handler attributes, and URL-loading attributes. Toggle a class instead of style.' } },
        ] } },
    ]);
}

export default com(HowItWorks);
