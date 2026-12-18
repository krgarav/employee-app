import { useEffect, useState } from "react";
import  type { Employee } from "../types/employee.type";
import { get_Employees } from "../services/employeeService";

export const useEmployee = () => {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchEmployees = async () => {
      setLoading(true);
      try {
        const data = await get_Employees();
        setEmployees(data);
      } catch (error) {
        setError(
          error instanceof Error ? error?.message : "Something went wrong",
        );
      } finally {
        setLoading(false);
      }
    };
    fetchEmployees();
  }, []);

  return { employees, loading, error };
};
