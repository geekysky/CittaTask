import React, { useState, useMemo } from 'react';
import DynamicField from './DynamicField.jsx';
import { generateSchema } from './schemaUtils.js';
import { updateNestedState } from './stateUtils.js';

// initial config 
const initialConfig = {
  "cittaAgent": {
    "affinity": {},
    "affinityType": "capabilitySubset",
    "dataBucket": {
      "bucketName": "alpha.tenant.data",
      "rootPath": "qinstance1-tenant1",
      "s3IAMRole": "citta_emr_serverless_role"
    },
    "cittaAgentSet": {
      "default": {
        "cittaAgent": {
          "affinity": {
            "label": "default"
          },
          "swlhType": "AWS_EMR_SERVERLESS_BACKED"
        }
      },
      "default_new": {
        "cittaAgent": {
          "affinity": {
            "label": "default_new"
          }
        }
      }
    }
  },
  "swlhType": "AWS_EMR_SERVERLESS_BACKED"
};

const App = () => {
  const [formData, setFormData] = useState(initialConfig);
  const schema = useMemo(() => generateSchema(initialConfig), []);

  const handleChange = (path, newValue) => {
    setFormData((prevData) => updateNestedState(prevData, path, newValue));
  };

  // 4. Submission handler
  const handleSubmit = (e) => {
    e.preventDefault();
    // Log the final updated JSON and preserve the original structure as required
    console.log('Final Updated JSON:\n', JSON.stringify(formData, null, 2));
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h2>Dynamic Configuration Editor</h2>

      <form onSubmit={handleSubmit}>
        {/* Loop through the top-level keys of our schema and render the recursive fields */}
        {Object.keys(schema).map((key) => (
          <DynamicField
            key={key}
            schemaKey={key}
            schemaValue={schema[key]}
            path=""
            data={formData}
            onChange={handleChange}
          />
        ))}

        <button
          type="submit"
          style={{ marginTop: '20px', padding: '10px 20px', cursor: 'pointer' }}
        >
          Submit Changes
        </button>
      </form>
    </div>
  );
};

export default App;