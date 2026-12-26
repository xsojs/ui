import com from '@xso/com';

import Base from "./Base";
import Playground from "./Playground";
import Variants from "./Variants";
import LinkButtons from "./LinkButtons";
import StyledButtons from "./StyledButtons";
import ButtonTags from "./ButtonTags";
import Sizes from "./Sizes";
import IconButtons from "./IconButtons";
import DisabledState from "./DisabledState";
import BlockButtons from "./BlockButtons";
import ToggleButtons from "./ToggleButtons";
import ButtonPlugin from "./ButtonPlugin";

function ButtonPage() {
    this.view(() => [
        { svg: {
            class: 'd-none',
            'aria-hidden': 'true',
            _: [
                { symbol: {
                    id: 'arrow-left',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        'fill-rule': 'evenodd',
                        d: 'M15 8a.5.5 0 0 0-.5-.5H2.707l3.147-3.146a.5.5 0 1 0-.708-.708l-4 4a.5.5 0 0 0 0 .708l4 4a.5.5 0 0 0 .708-.708L2.707 8.5H14.5A.5.5 0 0 0 15 8',
                    } },
                } },
                { symbol: {
                    id: 'arrow-right',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        'fill-rule': 'evenodd',
                        d: 'M1 8a.5.5 0 0 1 .5-.5h11.793l-3.147-3.146a.5.5 0 0 1 .708-.708l4 4a.5.5 0 0 1 0 .708l-4 4a.5.5 0 0 1-.708-.708L13.293 8.5H1.5A.5.5 0 0 1 1 8z',
                    } },
                } },
                { symbol: {
                    id: 'plus-lg',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        'fill-rule': 'evenodd',
                        d: 'M8 2a.5.5 0 0 1 .5.5v5h5a.5.5 0 0 1 0 1h-5v5a.5.5 0 0 1-1 0v-5h-5a.5.5 0 0 1 0-1h5v-5A.5.5 0 0 1 8 2Z',
                    } },
                } },
                { symbol: {
                    id: 'magic',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        d: 'M9.5 2.672a.5.5 0 1 0 1 0V.843a.5.5 0 0 0-1 0v1.829Zm4.5.035A.5.5 0 0 0 13.293 2L12 3.293a.5.5 0 1 0 .707.707L14 2.707ZM7.293 4A.5.5 0 1 0 8 3.293L6.707 2A.5.5 0 0 0 6 2.707L7.293 4Zm-.621 2.5a.5.5 0 1 0 0-1H4.843a.5.5 0 1 0 0 1h1.829Zm8.485 0a.5.5 0 1 0 0-1h-1.829a.5.5 0 0 0 0 1h1.829ZM13.293 10A.5.5 0 1 0 14 9.293L12.707 8a.5.5 0 1 0-.707.707L13.293 10ZM9.5 11.157a.5.5 0 0 0 1 0V9.328a.5.5 0 0 0-1 0v1.829Zm1.854-5.097a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L8.646 5.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0l1.293-1.293Zm-3 3a.5.5 0 0 0 0-.706l-.708-.708a.5.5 0 0 0-.707 0L.646 13.94a.5.5 0 0 0 0 .707l.708.708a.5.5 0 0 0 .707 0L8.354 9.06Z',
                    } },
                } },
                { symbol: {
                    id: 'check2',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        d: 'M13.854 3.646a.5.5 0 0 1 0 .708l-7 7a.5.5 0 0 1-.708 0l-3.5-3.5a.5.5 0 1 1 .708-.708L6.5 10.293l6.646-6.647a.5.5 0 0 1 .708 0z',
                    } },
                } },
                { symbol: {
                    id: 'circle-half',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        d: 'M8 15A7 7 0 1 0 8 1v14zm0 1A8 8 0 1 1 8 0a8 8 0 0 1 0 16z',
                    } },
                } },
                { symbol: {
                    id: 'sun-fill',
                    viewBox: '0 0 16 16',
                    _: { path: {
                        d: 'M8 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM8 0a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 0zm0 13a.5.5 0 0 1 .5.5v2a.5.5 0 0 1-1 0v-2A.5.5 0 0 1 8 13zm8-5a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2a.5.5 0 0 1 .5.5zM3 8a.5.5 0 0 1-.5.5h-2a.5.5 0 0 1 0-1h2A.5.5 0 0 1 3 8zm10.657-5.657a.5.5 0 0 1 0 .707l-1.414 1.415a.5.5 0 1 1-.707-.708l1.414-1.414a.5.5 0 0 1 .707 0zm-9.193 9.193a.5.5 0 0 1 0 .707L3.05 13.657a.5.5 0 0 1-.707-.707l1.414-1.414a.5.5 0 0 1 .707 0zm9.193 2.121a.5.5 0 0 1-.707 0l-1.414-1.414a.5.5 0 0 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .707zM4.464 4.465a.5.5 0 0 1-.707 0L2.343 3.05a.5.5 0 1 1 .707-.707l1.414 1.414a.5.5 0 0 1 0 .708z',
                    } },
                } },
            ],
        } },
        { h1: { _: 'Button' } },
        { p: { _: 'Use Bootstrap’s custom button styles for actions in forms, dialogs, and more with support for multiple sizes, states, and more.' } },
        { [Base]: { } },
        { [Playground]: { } },
        { [Variants]: { } },
        { [LinkButtons]: { } },
        { [StyledButtons]: { } },
        { [ButtonTags]: { } },
        { [Sizes]: { } },
        { [IconButtons]: { } },
        { [DisabledState]: { } },
        { [BlockButtons]: { } },
        { [ToggleButtons]: { } },
        { [ButtonPlugin]: { } },
    ]);
}

export default com(ButtonPage);
