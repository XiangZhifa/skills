# Architecture Analysis: {{system_name}}

> **Layer:** {{layer_name}} | **Pattern:** {{architecture_pattern}} | **Complexity:** {{complexity_level}}

## Executive Summary

This document describes the architectural structure of `{{system_name}}` within the Mars3D ecosystem. The system follows a **{{architecture_pattern}}** approach, enabling {{capability_statement}}.

---

## Component Hierarchy

```
{{tree_representation}}
```

---

## Data Flow

1. **Input Layer** - {{input_description}}
   - Receives: {{input_sources}}

2. **Processing Layer** - {{processing_description}}
   - Transforms: {{transformations}}

3. **Storage Layer** - {{storage_description}}
   - Persistence: {{persistence_mechanism}}

4. **Output Layer** - {{output_description}}
   - Delivers: {{output_destinations}}

---

## Key Interfaces

### {{interface_a_name}}
```typescript
{{interface_a_signature}}
```
Purpose: {{interface_a_purpose}}

### {{interface_b_name}}
```typescript
{{interface_b_signature}}
```
Purpose: {{interface_b_purpose}}

---

## Extension Points

| Point | Hook Type | Expected Return | Registration |
|-------|-----------|-----------------|--------------|
{{#each extension_points}}
| {{name}} | {{hook_type}} | {{return_type}} | `{{registration}}` |
{{/each}}

---

## Constraints & Boundaries

- **Max Depth:** {{max_hierarchy_depth}}
- **Thread Safety:** {{thread_safety_note}}
- **Memory Model:** {{memory_model_description}}
