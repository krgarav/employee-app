import type { Employee } from "../types/employee.type";
import { EmployeeCard } from "./EmployeeCard";

interface EmployeeListProp {
  employees: Employee[];
  onDelete: (id: number) => void;
}
const EmployeeList = ({ employees, onDelete }: EmployeeListProp) => {
  if (employees?.length === 0) {
    return <div>No Employee found</div>;
  }

  return (
    <div>
      {employees?.map((employee) => {
        return (
          <EmployeeCard
            key={employee?.id}
            employee={employee}
            onDelete={onDelete}
          />
        );
      })}
    </div>
  );
};

export default EmployeeList;
