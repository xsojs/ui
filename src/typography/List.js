import com from "@xso/com";

import baseProps from "../utils/baseProps";
import {isArray, isObject} from "@xso/utils";

const List = com(function List(props) {
    const { unstyled = false, inline = false, _ } = props;
    this.view(()=> {
        let cssClass = '';
        if (unstyled === true) {
            cssClass = ' list-unstyled';
        }
        if (inline === true) {
            cssClass = 'list-inline';
            const setInline = (item)=> {
                if (isObject(item) && com.isSameType(item, ListItem)) {
                    com.props(item).inline = true;
                }
            };
            if (isArray(_)) {
                for (const i of _) {
                    setInline(i);
                }
            } else {
                setInline(_);
            }
        }
        return [
            { ul: {
                ...baseProps(props, { class: cssClass }),
                _
            } }
        ];
    });
});

const ListItem = com(function ListItem(props) {
    const { inline, _ } = props;
    this.view(()=> {
        let cssClass = '';
        if (inline) {
            cssClass = 'list-inline-item';
        }
        return { li: {
            ...baseProps(props, {class: cssClass}),
            _
        } };
    });
});

List.Item = ListItem;

export default List;
