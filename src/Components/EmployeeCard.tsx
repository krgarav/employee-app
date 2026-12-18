import type { Employee } from "../types/employee.type";

interface EmployeeCardProp {
  employee: Employee;
  onDelete: (id: number) => void;
}

export const EmployeeCard = ({ employee, onDelete }: EmployeeCardProp) => {
  return (
    <div style={{display : "flex"}}>
      <h1>{employee?.name}</h1>
      <button
        onClick={() => {
          onDelete(employee?.id);
        }}
      >
        Delete
      </button>
    </div>
  );
};
