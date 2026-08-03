export const positionOptions = [
  { id: "ceo", name: "CEO", value: "ceo" },
  { id: "owner", name: "Owner", value: "owner" },
  { id: "director", name: "Director", value: "director" },
  { id: "manager", name: "Manager", value: "manager" },
  { id: "supervisor", name: "Supervisor", value: "supervisor" },
  { id: "hr-manager", name: "HR Manager", value: "HR Manager" },
  { id: "it-manager", name: "IT Manager", value: "IT Manager" },
  { id: "developer", name: "Developer", value: "Developer" },
  { id: "other", name: "Other", value: "Other" },
];

export function getPositionLabel(value) {
  return positionOptions.find((option) => option.value === value)?.name ?? "";
}
