import {Button, Placeholder, Toast} from "@xso/ui";

export function toastHeader({
    title = 'Bootstrap',
    time = '11 mins ago',
    smallClass = null,
} = {}) {
    const smallProps = { _: time };
    if (smallClass) {
        smallProps.class = smallClass;
    }
    return { [Toast.Header]: { _: [
        { [Placeholder]: {
            width: 20,
            height: 20,
            background: '#007aff',
            class: 'rounded me-2',
        } },
        { strong: { class: 'me-auto', _: title } },
        { small: smallProps },
        { [Button.Close]: { dismiss: 'toast' } },
    ] } };
}

export function toastBody(content) {
    return { [Toast.Body]: { _: content } };
}

export function simpleToast({
    title = 'Bootstrap',
    time = '11 mins ago',
    text = 'Hello, world! This is a toast message.',
    smallClass = null,
    ...props
} = {}) {
    return { [Toast]: {
        show: true,
        autohide: false,
        ...props,
        _: [
            toastHeader({ title, time, smallClass }),
            toastBody(text),
        ],
    } };
}

export const toastThemes = ['primary', 'accent', 'success', 'danger'];
