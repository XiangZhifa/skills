# `L.Class`

Powers OOP facilities. Uses JS standard `extends` keyword. Special features:
- **Options**: merged with parent options (use `static { this.setDefaultOptions({...}) }`).
- **Mixins**: `MyClass.include(MyMixin)` to add methods/props.
- **Constructor hooks**: `beforeInit`, `initialize`, `afterInit`.

**Class methods** (in static block):
- `setDefaultOptions(<Object> options)` — set default options for the class.
- `include(<Object> mixin)` — add methods/properties from a mixin.
- `extend(<Object> props)` — create a subclass.
- `addInitHook(<Function> fn)` / `addInitHook(<String> methodName, ...args)` — run after `initialize`.

**Instance properties**:
- `options: Object` — merged options.
