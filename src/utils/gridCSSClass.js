import {isBoolean, isNumber, isObject, isString} from "@xso/utils";

const breakpointAliases = {
    xxl: '2xl',
};

function normalizeBreakpoint(key) {
    return breakpointAliases[key] || key;
}

function isBaseBreakpoint(key) {
    return key === 'default' || key === 'xs';
}

function normalizeResponsiveValue(data) {
    if (!isString(data)) {
        return data;
    }
    const match = data.match(/^(xs|sm|md|lg|xl|2xl|xxl)-(.+)$/);
    if (!match) {
        return data;
    }
    const breakpoint = normalizeBreakpoint(match[1]);
    if (isBaseBreakpoint(breakpoint)) {
        return { default: match[2] };
    }
    return { [breakpoint]: match[2] };
}

function addResponsiveClasses(cssClass, className, data) {
    data = normalizeResponsiveValue(data);
    if (data === null || data === undefined || data === false || data === '') {
        return cssClass;
    }
    if (isNumber(data) || isString(data)) {
        return `${cssClass} ${className}-${data}`;
    }
    if (isBoolean(data)) {
        return data ? `${cssClass} ${className}` : cssClass;
    }
    if (isObject(data)) {
        for (const key of Object.keys(data)) {
            const value = data[key];
            if (value === null || value === undefined || value === false || value === '') {
                continue;
            }
            if (isBaseBreakpoint(key)) {
                if (isBoolean(value)) {
                    if (value) {
                        cssClass += ` ${className}`;
                    }
                } else if (isNumber(value) || isString(value)) {
                    cssClass += ` ${className}-${value}`;
                }
                continue;
            }
            const breakpoint = normalizeBreakpoint(key);
            if (isBoolean(value)) {
                if (value) {
                    cssClass += ` ${breakpoint}:${className}`;
                }
            } else if (isNumber(value) || isString(value)) {
                cssClass += ` ${breakpoint}:${className}-${value}`;
            }
        }
    }
    return cssClass;
}

function loadDataConfigs(configs) {
    let cssClass = '';
    for (const config of configs) {
        cssClass = addResponsiveClasses(cssClass, config.class, config.data);
    }
    return cssClass;
}

function loadMarginClass(prefix, data) {
    if (data === null || data === undefined || data === false) {
        return '';
    }
    if (data === true) {
        return ` ${prefix}-auto`;
    }
    if (isNumber(data) || isString(data)) {
        return ` ${prefix}-${data}`;
    }
    if (isObject(data)) {
        const normalized = {};
        for (const key of Object.keys(data)) {
            if (data[key] === true) {
                normalized[key] = 'auto';
            } else if (data[key] !== null && data[key] !== undefined && data[key] !== false) {
                normalized[key] = data[key];
            }
        }
        if (Object.keys(normalized).length === 0) {
            return '';
        }
        return loadDataConfigs([{class: prefix, data: normalized}]);
    }
    return '';
}

const gridCSSClass = {
    loadDataConfigs,
    col: (props)=> {
        const {
            auto = false, span = null, offset = null, order = null,
            alignSelf = null,
            marginLeftAuto = null, marginRightAuto = null,
            marginStartAuto = null, marginEndAuto = null,
            xs, sm, md, lg, xl, xxl
        } = props;
        const twoXl = props['2xl'];
        let cssClass = '';
        let hasAnyWidth = false;
        if (auto) {
            if (auto === true) {
                cssClass += ' col-auto';
                hasAnyWidth = true;
            } else if (isObject(auto)) {
                const autoData = {};
                for (const key of Object.keys(auto)) {
                    if (auto[key] === true) {
                        autoData[key] = 'auto';
                    } else if (auto[key] !== null && auto[key] !== undefined && auto[key] !== false) {
                        autoData[key] = auto[key];
                    }
                }
                if (Object.keys(autoData).length > 0) {
                    cssClass += loadDataConfigs([{ class: 'col', data: autoData }]);
                    hasAnyWidth = true;
                }
            }
        }
        if (span !== null && span !== undefined && span !== false) {
            if (isNumber(span) || isString(span) || isBoolean(span)) {
                if (!isBoolean(span) || span) {
                    hasAnyWidth = true;
                }
            } else if (isObject(span)) {
                for (const key of Object.keys(span)) {
                    if (span[key] !== null && span[key] !== undefined && span[key] !== false && span[key] !== '') {
                        hasAnyWidth = true;
                    }
                }
            }
            cssClass += loadDataConfigs([{ class: 'col', data: span }]);
        }
        const responsiveData = {};
        if (xs !== null && xs !== undefined && xs !== false) {
            responsiveData.xs = xs;
        }
        if (sm !== null && sm !== undefined && sm !== false) {
            responsiveData.sm = sm;
        }
        if (md !== null && md !== undefined && md !== false) {
            responsiveData.md = md;
        }
        if (lg !== null && lg !== undefined && lg !== false) {
            responsiveData.lg = lg;
        }
        if (xl !== null && xl !== undefined && xl !== false) {
            responsiveData.xl = xl;
        }
        if (twoXl !== null && twoXl !== undefined && twoXl !== false) {
            responsiveData['2xl'] = twoXl;
        } else if (xxl !== null && xxl !== undefined && xxl !== false) {
            responsiveData['2xl'] = xxl;
        }
        if (Object.keys(responsiveData).length > 0) {
            hasAnyWidth = true;
            cssClass += loadDataConfigs([{ class: 'col', data: responsiveData }]);
        }
        if (!hasAnyWidth) {
            cssClass += ' col';
        }
        cssClass += loadDataConfigs([
            { class: 'offset', data: offset },
            { class: 'align-self', data: alignSelf },
            { class: 'order', data: order },
        ]);
        cssClass += loadMarginClass('ms', marginStartAuto !== null ? marginStartAuto : marginLeftAuto);
        cssClass += loadMarginClass('me', marginEndAuto !== null ? marginEndAuto : marginRightAuto);
        return cssClass.trim();
    }
};

export default gridCSSClass;
