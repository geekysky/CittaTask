import React from "react";

// recursive DFS 
const DynamicField = ({ schemaKey, schemaValue, path, data, onChange }) => {
    // current path -> nested...
    const currpath = path ? `${path}.${schemaKey}` : schemaKey;

    // value of this field
    const value = data !== undefined ? data[schemaKey] : '';

    // for nested objects
    // parent -> child downwards DFS 
    if (schemaValue.type === 'object') {
        return (
            <fieldset style={{ marginLeft: '20px', marginBottom: '10px' }}>
                <legend><strong>{schemaKey}</strong></legend>
                {Object.keys(schemaValue.properties).map((childKey) => (
                    <DynamicField
                        key={childKey}
                        schemaKey={childKey}
                        schemaValue={schemaValue.properties[childKey]}
                        path={currpath}
                        data={value || {}}
                        onChange={onChange}
                    />
                ))}
            </fieldset>
        );
    }

    if (schemaValue.type === 'string') {
        return (
            <div style={{ marginBottom: '8px' }}>
                <label>{schemaKey}: </label>
                <input
                    type="text"
                    value={value}
                    onChange={(e) => onChange(currpath, e.target.value)}
                />
            </div>
        );
    }

    if (schemaValue.type === 'number') {
        return (
            <div style={{ marginBottom: '8px' }}>
                <label>{schemaKey}: </label>
                <input
                    type="number"
                    value={value}
                    onChange={(e) => onChange(currpath, e.target.value)}
                />
            </div>
        );
    }

    if (schemaValue.type === 'boolean') {
        return (
            <div style={{ marginBottom: '8px' }}>
                <label>{schemaKey}: </label>
                <input
                    type="checkbox"
                    checked={!value}
                    onChange={(e) => onChange(currpath, e.target.value)}
                />
            </div>
        );
    }

    return null;
};

export default DynamicField;
