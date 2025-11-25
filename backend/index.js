require("dotenv").config();
const express = require("express");
const { PrismaClient, Prisma } = require("@prisma/client");
const { Pool } = require("pg");
const { PrismaPg } = require("@prisma/adapter-pg");

// Create a connection pool for the database
const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const app = express();
const cors = require('cors');
app.use(cors());

const PORT = process.env.PORT || 3000;

app.post("/employees", async (req, res) => {
  const { name, email, salary } = req.body;

  if (typeof name !== 'string' || typeof email !== 'string' || typeof salary !== 'number') {
    return res
      .status(400)
      .json({ error: "Nome, email devem ser strings e salário deve ser um número." });
  }
  
  // validação de email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return res.status(400).json({ error: "Por favor, use um email válido." });
  }

  if (isNaN(salary) || salary < 0) {
    return res.status(400).json({ error: "Salário deve ser positivo." });
  }

  try {
    const newEmployee = await prisma.employee.create({
      data: {
        name,
        email,
        salary: String(salary),
      },
    });

    res.status(201).json(newEmployee);
  } catch (err) {

    if (
      err instanceof Prisma.PrismaClientKnownRequestError &&
      err.code === "P2002"
    ) {
      return res
        .status(409)
        .json({ error: "Um funcionário com este email já existe." });
    }
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/employees", async (req, res) => {
  try {
    const employees = await prisma.employee.findMany({
      orderBy: { createdAt: 'desc' }
    });
    res.status(200).json(employees);
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.get("/employees/summary", async (req, res) => {
  try {

    const summary = await prisma.$transaction([
      prisma.employee.count(),
      prisma.employee.aggregate({
        _avg: {
          salary: true,
        },
      }),
    ]);

    const totalEmployees = summary[0];
    const averageSalary = summary[1]._avg.salary;

    res.status(200).json({
      totalEmployees: totalEmployees,
      averageSalary: averageSalary ? parseFloat(averageSalary) : 0,
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).json({ error: "Server error" });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
