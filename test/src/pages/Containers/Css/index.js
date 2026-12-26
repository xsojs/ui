import com from '@xso/com';

function Css() {
    this.view(() => [
        { h3: { _: 'CSS' } },
        { p: { _: 'Bootstrap generates container classes from its Sass maps and mixins. In XSO, use Container props to output those classes without writing Sass.' } },
        { h4: { _: 'Sass variables' } },
        { p: { _: 'Bootstrap’s predefined container max-widths are generated from a Sass map. Customize that map when you need different container widths.' } },
        { h4: { _: 'Sass mixins' } },
        { p: { _: 'Bootstrap also provides a make-container mixin for creating custom container classes. Use Container and its props for the standard responsive container classes.' } },
    ]);
}

export default com(Css);
