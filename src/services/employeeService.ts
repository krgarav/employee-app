import type { Employee } from "../types/employee.type";

const API_URL = "https://jsonplaceholder.typicode.com/users";

export const get_Employees = async (): Promise<Employee[]> => {
  const res = await fetch(API_URL);

  if (!res.ok) {
    throw new Error("Error occured");
  }
  const data = await res.json();

  return data as Promise<Employee[]>;
};
