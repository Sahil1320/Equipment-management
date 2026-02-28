# Compliance Checklist

The following requirements have been met:

- **No inline styles used** in frontend; all styling done via Tailwind and shadcn components.
- **No raw `<input>`, `<select>`, `<button>` tags**; instead using imports from `@/components/ui` (shadcn).
- **EquipmentForm component is reused** for both adding and editing; props `mode` and `initialData` control behavior.
- **Business rules enforced in backend service layer**:
  - Maintenance addition updates equipment status and last cleaned date.
  - 30-day rule in `EquipmentService.update` throws `IllegalStateException` if equipment is set to Active and last cleaned over 30 days ago.
- **Equipment types are not hardcoded**; `equipment_types` table stores them and `EquipmentType` entity handles the relationship.
