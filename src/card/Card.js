import com from "@xso/com";

import baseProps from "../utils/baseProps";

import Body from "./Body";
import Header from "./Header";
import Footer from "./Footer";
import Subtitle from "./Subtitle";
import Image from "./Image";
import ImgOverlay from "./ImgOverlay";
import Group from "./Group";

const Card = com(function Card(props) {
    const {
        tag = 'div',
        theme = null,
        subtle = false,
        translucent = false,
        row = false,
        body = false,
        _
    } = props;
    let cssClass = 'card';
    if (theme) {
        cssClass += ` theme-${theme}`;
    }
    if (subtle) {
        cssClass += ' card-subtle';
    }
    if (translucent) {
        cssClass += ' card-translucent';
    }
    if (row) {
        cssClass += ' card-row';
    }
    if (body) {
        cssClass += ' card-body';
    }
    this.view(()=> [
        { [tag]: {
            ...baseProps(props, { class: cssClass }),
            _
        } }
    ]);
});

Card.Body = Body;
Card.Header = Header;
Card.Footer = Footer;
Card.Subtitle = Subtitle;
Card.Image = Image;
Card.ImgOverlay = ImgOverlay;
Card.Group = Group;

export default Card;
