import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

export default function FieldRenderer({ field, value, onChange }) {
  switch (field.type) {
    case "string":
      return (
        <TextField
          fullWidth
          required={field.required}
          label={field.name}
          value={value || ""}
          onChange={(e) => onChange(field.name, e.target.value)}
        />
      );

    case "boolean":
      return (
        <FormControlLabel
          control={
            <Checkbox
              checked={Boolean(value)}
              onChange={(e) => onChange(field.name, e.target.checked)}
            />
          }
          label={field.name}
        />
      );

    case "object":
      return (
        <TextField
          fullWidth
          required={field.required}
          label={`${field.name}.id`}
          type="number"
          value={value?.id ?? ""}
          onChange={(e) =>
            onChange(field.name, { id: Number(e.target.value) })
          }
        />
      );

    case "array":
      return (
        <Stack spacing={1}>
          <Typography variant="subtitle2">
            {field.name} IDs (comma separated)
          </Typography>
          <TextField
            fullWidth
            required={field.required}
            value={(value || []).map((v) => v?.id ?? "").filter(id => id !== "").join(",")}
            onChange={(e) => {
              const ids = e.target.value
                .split(",")
                .map((v) => v.trim())
                .filter(Boolean)
                .map((id) => Number(id))
                .filter((id) => !isNaN(id)); // Filter out invalid numbers
              
              onChange(
                field.name,
                ids.map((id) => ({ id }))
              );
            }}
          />
        </Stack>
      );

    default:
      return null;
  }
}
