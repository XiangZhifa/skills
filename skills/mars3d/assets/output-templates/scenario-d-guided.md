# Guided Task: {{task_title}}

**Objective:** {{task_objective}}
**Audience:** {{target_user_level}} developers
**Estimated Time:** {{estimated_duration}}

---

## Before You Begin

Prerequisites:
{{#each prerequisites}}
- [ ] {{prerequisite}}
{{/each}}

---

## Step 1: Setup Environment

```bash
{{step1_commands}}
```

Verify installation:
```bash
{{step1_verification}}
```

**Checkpoint:** {{step1_checkpoint}}

---

## Step 2: Configure {{config_target}}

Edit `{{config_file_path}}`:

```javascript
{{config_code_block}}
```

**Checkpoint:** {{step2_checkpoint}}

---

## Step 3: Implement Feature

### Option A: Basic Implementation

```javascript
{{option_a_code}}
```

### Option 4: Advanced Implementation

```javascript
{{option_b_code}}
```

**Which option fits your use case?** {{option_selection_criteria}}

**Checkpoint:** {{step3_checkpoint}}

---

## Step 5: Test & Validate

```javascript
{{test_code}}
```

Expected output:
```
{{expected_output}}
```

---

## Step 6: Deploy

```bash
{{deploy_commands}}
```

---

## Troubleshooting

| Issue | Cause | Solution |
|-------|-------|----------|
{{#each troubleshooting_entries}}
| {{issue}} | {{cause}} | {{solution}} |
{{/each}}

---

## Next Steps

- Explore: {{next_explore_topic}}
- Learn more: {{further_reading_link}}
- Community: {{community_resource}}
