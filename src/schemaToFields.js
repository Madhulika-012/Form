export function schemaToFields(schema) {
    // Add null checks to prevent errors if schema structure is unexpected
    if (!schema?.properties?.body?.properties?.data) {
      console.error("Invalid schema structure: missing properties.body.properties.data");
      return [];
    }
    
    const dataSchema = schema.properties.body.properties.data;
    const required = new Set(dataSchema.required || []);
  
    if (!dataSchema.properties) {
      console.error("Invalid schema structure: missing data.properties");
      return [];
    }
  
    return Object.entries(dataSchema.properties).map(([name, def]) => ({
      name,
      type: def.type,
      required: required.has(name),
      itemType: def.items?.type,
      properties: def.properties || null
    }));
  }
  