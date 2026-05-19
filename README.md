# Banking Microservices System

## Project Overview

This project is a simplified banking system developed using a Microservices Architecture.

The system manages:
- Customers
- Bank Accounts
- Transactions

The project uses:
- REST API
- GraphQL
- gRPC
- Kafka 4.x
- SQLite
- RxDB

Each microservice is independent and has its own database/schema.

---

# Technologies Used

| Technology | Purpose |
|---|---|
| Node.js | Backend |
| Express.js | REST API |
| Apollo Server | GraphQL API |
| gRPC | Synchronous communication |
| Kafka 4.x | Asynchronous communication |
| SQLite | SQL database |
| RxDB | NoSQL database |
| Sequelize | ORM |

---

# Project Architecture

```text
banking-microservices/
│
├── customer-service/
├── account-service/
├── transaction-service/
├── api-gateway/
└── README.md
```

---

# Microservices Description

## 1. Customer Service

Manages customers:
- Create customer
- Get customer
- Get all customers

### Database
SQLite

### gRPC Port
50051

---

## 2. Account Service

Manages bank accounts:
- Create account
- Get account
- Get all accounts
- Update balance

### Database
SQLite

### gRPC Port
50052

---

## 3. Transaction Service

Manages transactions:
- Create transaction
- Get transaction
- Get all transactions

### Database
RxDB

### gRPC Port
50053

### Kafka Producer
Publishes events to:
transaction-created

---

## 4. API Gateway

Central entry point of the system.

Provides:
- REST API
- GraphQL API

### Port
4000

---

# Kafka Topic

## Topic Used

transaction-created

---

# Supported Account Types

| Type | Description |
|---|---|
| saving | Savings account |
| current | Current account |
| business | Business account |
| student | Student account |

---

# Supported Transaction Types

| Type | Description |
|---|---|
| deposit | Add money |
| withdrawal | Withdraw money |
| payment | Payment transaction |

---

# REST API Endpoints

## Customers

POST /customers  
GET /customers/:id  
GET /customers

---

## Accounts

POST /accounts  
GET /accounts/:id  
GET /accounts

---

## Transactions

POST /transactions  
GET /transactions/:id  
GET /transactions

---

# GraphQL API

## URL

http://localhost:4000/graphql

---

# GraphQL Query Example

```graphql
query {

  customers {

    id
    name
    email
  }
}
```

---

# GraphQL Mutation Example

```graphql
mutation {

  createTransaction(

    accountId: 1

    type: "deposit"

    amount: 500

  ) {

    id
    amount
  }
}
```

---

# Installation

## Install Dependencies

```bash
npm install
```

---

# Kafka 4.x Setup

```bash
cd C:\kafka\kafka
.\bin\windows\kafka-server-start.bat .\config\server.properties
```

---

# Run Microservices

## Customer Service

```bash
cd customer-service
node index.js
```

## Account Service

```bash
cd account-service
node index.js
```

## Transaction Service

```bash
cd transaction-service
node index.js
```

## API Gateway

```bash
cd api-gateway
node index.js
```

---

# Features Implemented

- REST API
- GraphQL API
- gRPC Communication
- Kafka Messaging
- Independent Databases
- CRUD Operations
- API Gateway
- Asynchronous Event Processing

---

# Conclusion

This project demonstrates a complete Microservices Architecture using modern backend technologies.

The system implements:
- synchronous communication with gRPC
- asynchronous communication with Kafka
- centralized API Gateway
- REST and GraphQL APIs
- independent databases
- autonomous services
