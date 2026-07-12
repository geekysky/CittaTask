export const getFieldtype = (value) => {
    if (Array.isArray(value))
        return 'array';

    if (value !== null && typeof value === 'object')
        return 'object';

    if (value === null)
        return null;

    return typeof value;

};

export function generateSchema(data) {
    if (!data || typeof data !== 'object')
        return null;

    const schema = {};

    for (const key in data) {
        const val = data[key];
        const type = getFieldtype(val);

        if (type === 'object') {
            schema[key] = {
                type: 'object',
                properties: generateSchema(val)
            };
        }
        else if (type === 'array') {
            // all elements of samr type...
            schema[key] = {
                type: 'array',
                items: getFieldtype(val[0])
            };
        }
        else {
            // number,string, bool
            schema[key] = {
                type: type
            };
        }
    }

    return schema;
}