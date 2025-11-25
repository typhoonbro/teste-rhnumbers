export interface Employee {
  id: number;
  name: string;
  email: string;
  salary: string; // Prisma Decimal é retornado como string
  createdAt: string; // Prisma DateTime é retornado como string
}

export interface Summary {
  totalEmployees: number;
  averageSalary: number;
}


