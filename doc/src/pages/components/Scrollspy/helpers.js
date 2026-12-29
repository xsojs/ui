import {H4} from "@xso/ui";

export const scrollPaneStyle = {
    height: '240px',
    overflowY: 'auto',
    position: 'relative',
};

export const scrollText = 'This is some placeholder content for the scrollspy page. Note that as you scroll down the page, the appropriate navigation link is highlighted. It’s repeated throughout the component example. We keep adding some more example copy here to emphasize the scrolling and highlighting.';

export function scrollSections(items) {
    return items.flatMap(({ id, title }) => [
        { [H4]: { id, _: title } },
        { p: { _: scrollText } },
        { p: { _: 'Keep scrolling to see the next section become active in the navigation.' } },
    ]);
}
