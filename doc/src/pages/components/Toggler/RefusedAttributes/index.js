import com from '@xso/com';

function RefusedAttributes() {
    this.view(() => [
        { h3: { _: 'Refused attributes' } },
        { p: { _: 'Toggler never sets an attribute that can run script or load a URL because its options come from data-bs-* attributes that HTML sanitizers usually keep. It does nothing for the following attributes:' } },
        { ul: { _: [
            { li: { _: 'id and style.' } },
            { li: { _: 'Any event handler attribute, including onclick, onmouseover, and all other on* attributes.' } },
            { li: { _: 'URL attributes: action, background, data, formaction, href, poster, src, srcdoc, srcset, and xlink:href.' } },
        ] } },
        { p: { _: 'Toggle a class instead of style, and choose data or ARIA attributes for state instead of executable attributes.' } },
    ]);
}

export default com(RefusedAttributes);
