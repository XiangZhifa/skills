# API Search Results: {{entity_type}}

**Query:** `{{search_query}}`
**Matched:** {{result_count}} result(s)
**Generated:** {{timestamp}}

---

## {{entity_type}} Overview

{{entity_description}}

---

## Available Methods

| Method | Description | Parameters |
|--------|-------------|------------|
{{#each methods}}
| `{{name}}` | {{description}} | {{param_count}} params |
{{/each}}

---

## Usage Example

```javascript
const {{var_name}} = new {{entity_type}}({{constructor_params}});

// {{method_name}} example
{{var_name}}.{{method_name}}({{method_params}});
```

---

## Related Entities

{{#each related}}
- [{{name}}]({{link}}) - {{relationship}}
{{/each}}
