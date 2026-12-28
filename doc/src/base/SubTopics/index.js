import com from "@xso/com";
import css from "@xso/css";
import {Nav, Icon} from "@xso/ui";

import vars from "../../styles/vars.js";
import style from "./style.js";

function SubTopics() {
    const elements = this.state([]);
    const activeIndex = this.state(null);

    const updateActive = (list = elements.val) => {
        let index = null;
        if (list && list.length > 0) {
            const headerOffset = parseInt(vars.header.height.replace("px", "")) + 28;
            index = 0;
            for (let i = 0; i < list.length; i++) {
                if (list[i].offsetTop - headerOffset <= window.scrollY) {
                    index = i;
                }
            }
        }
        if (activeIndex.val !== index) {
            activeIndex.$val = index;
        }
    };

    this.setElements = (e) => {
        elements.$val = e;
        updateActive(e);
    };

    const handleScroll = () => {
        updateActive();
    };

    this.mount(() => {
        document.addEventListener("scroll", handleScroll, {
            passive: true,
            capture: false
        });
        window.addEventListener("resize", handleScroll);
    });

    this.unmount(() => {
        document.removeEventListener("scroll", handleScroll);
        window.removeEventListener("resize", handleScroll);
    });

    this.postRender(() => {
        updateActive();
    });

    this.view(() => [
        { aside: {
            class: css(style.container),
            _: { [Nav]: {
                class: 'flex-column ' + css(style.nav),
                _: [
                    { [Nav.Item]: {
                        _: { h6: {
                            class: css(style.title),
                            _: [
                                { [Icon]: {
                                    class: css(style.titleIcon),
                                    _: { path: {
                                        'fill-rule': 'evenodd',
                                        d: 'M2.5 12a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5m0-4a.5.5 0 0 1 .5-.5h10a.5.5 0 0 1 0 1H3a.5.5 0 0 1-.5-.5',
                                    } },
                                } },
                                { span: { class: css(style.titleLabel), _: 'On this page' } },
                            ],
                        } },
                    } },
                    ...elements.val.map((element, index) => {
                        const active = activeIndex.val === index;
                        return { [Nav.Item]: {
                            _: { [Nav.Link]: {
                                class: css(style.link),
                                href: '#',
                                active,
                                onClick: (e) => {
                                    e.preventDefault();
                                    window.scrollTo({
                                        top: element.offsetTop - 20 - parseInt(vars.header.height.replace("px", "")),
                                        behavior: 'instant',
                                    });
                                    activeIndex.$val = index;
                                },
                                _: [
                                    { span: {
                                        class: css(style.linkBullet) + (active ? ' ' + css(style.linkBulletActive) : ''),
                                    } },
                                    { span: { class: css(style.linkLabel), _: element.innerText } },
                                ],
                            } },
                        } };
                    }),
                ],
            } },
        } },
    ]);
}

export default com(SubTopics);
