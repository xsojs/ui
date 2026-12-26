import com from '@xso/com';

import GlobalSettings from "./GlobalSettings";
import Headings from "./Headings";
import GlobalFontSizes from "./GlobalFontSizes";
import InlineText from "./InlineText";
import TextUtilities from "./TextUtilities";
import Abbreviations from "./Abbreviations";
import Blockquotes from "./Blockquotes";
import Lists from "./Lists";
import ResponsiveFontSizes from "./ResponsiveFontSizes";
import Css from "./Css";

function TypographyPage() {
    this.view(() => [
        { h1: { _: 'Typography' } },
        { p: { _: 'Use typography components and Bootstrap utility classes for headings, body text, inline elements, blockquotes, and lists.' } },
        { [GlobalSettings]: {} },
        { [Headings]: {} },
        { [GlobalFontSizes]: {} },
        { [InlineText]: {} },
        { [TextUtilities]: {} },
        { [Abbreviations]: {} },
        { [Blockquotes]: {} },
        { [Lists]: {} },
        { [ResponsiveFontSizes]: {} },
        { [Css]: {} },
    ]);
}

export default com(TypographyPage);
