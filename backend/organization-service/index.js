const express = require('express');
const cors = require('cors');
const app = express();
const port = 3002;

// Middleware
app.use(cors());
app.use(express.json());

// --- THIS IS A DUMMY DATABASE ---
let companies = [
  { id: 1, name: 'Stark Industries', location: 'New York' },
  { id: 2, name: 'Wayne Enterprises', location: 'Gotham' },
  { id: 3, name: 'Cyberdyne Systems', location: 'Sunnyvale' }
];
let nextId = 4;

// --- CRUD Endpoints for Companies ---

// GET all companies
app.get('/companies', (req, res) => {
  console.log('GET /companies - Returning all companies');
  res.json(companies);
});

// GET a single company by ID
app.get('/companies/:id', (req, res) => {
  const company = companies.find(c => c.id === parseInt(req.params.id));
  if (company) {
    console.log(`GET /companies/${req.params.id} - Found company:`, company);
    res.json(company);
  } else {
    console.log(`GET /companies/${req.params.id} - Company not found`);
    res.status(404).send('Company not found');
  }
});

// POST a new company
app.post('/companies', (req, res) => {
  const newCompany = {
    id: nextId++,
    name: req.body.name,
    location: req.body.location
  };
  companies.push(newCompany);
  console.log('POST /companies - Created new company:', newCompany);
  res.status(201).json(newCompany);
});

// PUT (update) a company
app.put('/companies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const companyIndex = companies.findIndex(c => c.id === id);
  if (companyIndex !== -1) {
    const updatedCompany = {
      id: id,
      name: req.body.name,
      location: req.body.location
    };
    companies[companyIndex] = updatedCompany;
    console.log(`PUT /companies/${id} - Updated company:`, updatedCompany);
    res.json(updatedCompany);
  } else {
    console.log(`PUT /companies/${id} - Company not found`);
    res.status(404).send('Company not found');
  }
});

// DELETE a company
app.delete('/companies/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const companyIndex = companies.findIndex(c => c.id === id);
  if (companyIndex !== -1) {
    companies.splice(companyIndex, 1);
    console.log(`DELETE /companies/${id} - Company deleted`);
    res.status(204).send();
  } else {
    console.log(`DELETE /companies/${id} - Company not found`);
    res.status(404).send('Company not found');
  }
});


app.listen(port, () => {
  console.log(`Organization service listening at http://localhost:${port}`);
});
