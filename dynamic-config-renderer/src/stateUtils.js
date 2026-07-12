export const updateNestedState = (obj, path, value) => {
    const keys = path.split('.');
    const newObj = { ...obj };
    let current = newObj;

    // second last key...
    for (let i = 0; i < keys.length - 1; i++) {
        const key = keys[i];

        current[key] = { ...current[key] };
        current = current[key];
    }

    //new value is set to leaf node
    current[keys[keys.length - 1]] = value;

    return newObj;
};