import { useState, useMemo } from "react";
import axios from "axios";
import type { Employee, Summary } from "./types";
import "./App.css";

// URL base da sua API de backend
const API_URL = "http://localhost:3000";

function App() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [summary, setSummary] = useState<Summary | null>(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleLoadData = async () => {
    setIsLoading(true);
    setError(null);
    try {
      // Faz as duas requisições em paralelo para mais eficiência
      const [employeesResponse, summaryResponse] = await Promise.all([
        axios.get<Employee[]>(`${API_URL}/employees`),
        axios.get<Summary>(`${API_URL}/employees/summary`),
      ]);

      setEmployees(employeesResponse.data);
      setSummary(summaryResponse.data);
    } catch (err) {
      console.error("Erro ao carregar dados:", err);
      setError(
        "Não foi possível carregar os dados do servidor. Verifique se o backend está rodando."
      );
    } finally {
      setIsLoading(false);
    }
  };

  // Filtra os funcionários com base no termo de busca (client-side)
  const filteredEmployees = useMemo(() => {
    if (!searchTerm) {
      return employees;
    }
    return employees.filter((employee) =>
      employee.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [employees, searchTerm]);

  return (
    <div className="App">
      <h1>Painel de Funcionários</h1>
      <button onClick={handleLoadData} disabled={isLoading}>
        {isLoading ? "Carregando..." : "Carregar Funcionários e Resumo"}
      </button>

      {error && <p className="error">{error}</p>}

      {employees.length > 0 && (
        <>
          <div className="search-container">
            <input
              type="text"
              placeholder="Buscar por nome..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          <table>
            <thead>
              <tr>
                <th>ID</th>
                <th>Nome</th>
                <th>Email</th>
                <th>Salário</th>
              </tr>
            </thead>
            <tbody>
              {filteredEmployees.map((employee) => (
                <tr key={employee.id}>
                  <td>{employee.id}</td>
                  <td>{employee.name}</td>
                  <td>{employee.email}</td>
                  <td>
                    {/* Formata o salário para o padrão brasileiro */}
                    {new Intl.NumberFormat("pt-BR", {
                      style: "currency",
                      currency: "BRL",
                    }).format(Number(employee.salary))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {summary && (
            <div className="summary-container">
              <h2>Resumo</h2>
              <p>Total de Funcionários: {summary.totalEmployees}</p>
              <p>
                Média Salarial:{" "}
                {new Intl.NumberFormat("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                }).format(summary.averageSalary)}
              </p>
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default App;
