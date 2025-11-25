export type Employee = {
  id: number;
  name: string;
  email: string;
  salary: string; // Prisma Decimal é retornado como string
  createdAt: string; // Prisma DateTime é retornado como string
};

export type Summary = {
  totalEmployees: number;
  averageSalary: number;
};
