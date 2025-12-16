import { useEffect, useState } from "react";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Box from "@mui/material/Box";

import { schemaToFields } from "./schemaToFields";
import FieldRenderer from "./FieldRenderer";
import "./App.css";

export default function App() {
  const [schema, setSchema] = useState(null);
  const [formData, setFormData] = useState({});

  useEffect(() => {
    const handleMessage = (event) => {
      const msg = event.data;

      if (
        msg?.type === "ui_component_render" &&
        msg?.source === "agentos" &&
        msg?.body?.schema
      ) {
        setSchema(msg.body.schema);
        setFormData(msg.body.data || {});
        console.log("Schema received:", msg.body.schema);
        console.log("Initial data:", msg.body.data);
      }
    };

    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, []);

  if (!schema) {
    return (
      <Box sx={{ p: 4 }}>
        <Typography variant="h6" color="text.secondary">
          Waiting for schema from parent window…
        </Typography>
      </Box>
    );
  }

  const fields = schemaToFields(schema);

  const isInvalid = fields.some((f) => {
    if (!f.required) return false;
    
    const value = formData[f.name];
    
    // Check for undefined or empty string
    if (value === undefined || value === "") return true;
    
    // Check for empty arrays
    if (Array.isArray(value)) {
      if (value.length === 0) return true;
      // Check if array contains valid entries (for object arrays, ensure they have required properties)
      if (f.type === "array" && value.some(item => !item || (typeof item === "object" && !item.id))) {
        return true;
      }
    }
    
    // Check for null values
    if (value === null) return true;
    
    return false;
  });

  const handleSubmit = () => {
    const payload = {
      body: {
        data: formData
      }
    };

    console.log("Submitting payload:", payload);

    window.parent.postMessage(
      {
        type: "ui_component_user_message",
        message: "Create contract",
        llmMessage: JSON.stringify(payload)
      },
      "*"
    );
  };

  return (
    <Box sx={{ p: 4, maxWidth: 900, margin: "0 auto" }}>
      <Typography variant="h4" sx={{ mb: 3 }}>
        Create Contract
      </Typography>

      <Stack spacing={2}>
        {fields.map((field) => (
          <FieldRenderer
            key={field.name}
            field={field}
            value={formData[field.name]}
            onChange={(name, value) =>
              setFormData((prev) => ({ ...prev, [name]: value }))
            }
          />
        ))}

        <Button
          variant="contained"
          size="large"
          disabled={isInvalid}
          onClick={handleSubmit}
        >
          Create Contract
        </Button>
      </Stack>
    </Box>
  );
}
