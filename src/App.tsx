import { useEffect, useMemo, useState } from "react";
import "./App.css";
import { useEmployee } from "./hooks/useEmployee";
import SearchBar from "./Components/SearchBar";
import EmployeeList from "./Components/EmployeeList";

function App() {
  const { employees, loading, error } = useEmployee();
  const [search, setSearch] = useState("");
  const handleDelete = (id) => {
    console.log(id);
  };
  const filteredSearch = useMemo(() => {
    return employees.filter((employee) => {
      return employee.name.toLowerCase().includes(search.toLowerCase());
    });
  }, [employees, search]);
  return (
    <>
      <h1>Employee Management</h1>
      <SearchBar search={search} onSearch={setSearch} />

      <EmployeeList employees={filteredSearch} onDelete={handleDelete} />
    </>
  );
}

export default App;
