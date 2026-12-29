import com from "@xso/com";

import Item from "./StepperItem";

const StepperLink = com(function StepperLink(props) {
    this.view(()=> [
        { [Item]: {
            ...props,
            tag: 'a',
        } }
    ]);
});

export default StepperLink;
