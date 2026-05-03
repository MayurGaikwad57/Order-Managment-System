# 🧾 Order & Payment System — Resilient Backend Design (Learning Project)

## 🚀 Overview

This project is not a CRUD application.

It is a **backend system design simulation** built to understand how real-world systems handle:

- Duplicate requests
- Concurrency issues
- Data consistency
- Payment failures
- Multi-table coordination

The goal is to **build intuition**, not just APIs.

---

## 🧠 Key Concepts Covered

- Idempotency (duplicate request handling)
- Optimistic locking (race condition prevention)
- Foreign key relationships (Order ↔ Payment)
- State machine design (order lifecycle)
- Multi-table consistency
- Transaction handling (atomic updates)
- Failure simulation (success / failure / crash scenarios)

---

## 🏗️ Tech Stack

- Node.js (Express)
- PostgreSQL
- Sequelize ORM
- Sequelize CLI (migrations)

---

## 📦 Project Structure (Feature-Based)

```
src/
│
├── modules/
│   ├── order/
│   │   ├── order.controller.js
│   │   ├── order.service.js
│   │   ├── order.routes.js
│   │
│   └── payment/
│       ├── payment.controller.js
│       ├── payment.service.js
│       ├── payment.routes.js
│
├── db/
│   ├── models/
│   └── migrations/
│
├── config/
├── app.js
└── server.js
```

---

## 🗄️ Database Design

### Orders Table

- id (UUID, PK)
- user_id
- status
- total_amount
- idempotency_key (UNIQUE)
- version (for optimistic locking)

---

### Payments Table

- id (UUID, PK)
- order_id (FK → orders.id)
- status (PENDING / SUCCESS / FAILED)
- amount
- payment_method
- transaction_id
- idempotency_key (UNIQUE)

---

## 🔗 Relationship

```
Order (1) → (Many) Payments
```

- One order can have multiple payment attempts (retries)
- Payments are linked using `order_id`

---

## 🔄 Order State Machine

```
CREATED
   ↓
PENDING_PAYMENT
   ↓
CONFIRMED        ← Payment SUCCESS
   ↓
PAYMENT_FAILED   ← Payment FAILED
```

---

## 💳 Payment Flow

### API

```
POST /payments
```

### Flow

1. Check idempotency key
2. Validate order exists
3. Validate order state
4. Validate amount
5. Create payment (PENDING)
6. Simulate payment (SUCCESS / FAILED)
7. Update payment status
8. Update order status
9. Return final payment

---

## 🔁 Idempotency Handling

Same request → Same response

- Client sends `idempotency_key`
- System ensures:
  - No duplicate payments
  - Safe retries

---

## ⚔️ Concurrency Handling

Handled using:

- Unique constraints (DB level)
- Idempotency keys
- Optimistic locking (orders)

---

## 🔐 Transaction Handling

Used to ensure **atomic consistency** between:

```
Payment update + Order update
```

### Why?

To prevent partial updates:

```
Payment → SUCCESS
Order → NOT updated ❌
```

### Solution:

- Wrap operations in a DB transaction
- Commit only if all succeed
- Rollback on failure

---

## ⚠️ Important Learning

### Transactions are NOT enough in real systems

This system simulates payment internally.

In real-world systems:

- Payment is external (e.g., Stripe, Razorpay)
- Transactions cannot span external systems
- Systems rely on:
  - Event-driven architecture
  - Retry mechanisms
  - Eventual consistency

---

## 🧪 Test Scenarios

### 1. Successful Payment

- Order → CONFIRMED

### 2. Failed Payment

- Order → PAYMENT_FAILED

### 3. Retry Payment

- FAILED → SUCCESS → CONFIRMED

### 4. Duplicate Request

- Same idempotency key → no new record

### 5. Invalid Order

- Returns error

### 6. Amount Mismatch

- Validation error

### 7. Invalid State

- Prevents double payment

---

## 🧠 Key Takeaways

- Systems fail by default — design for it
- Idempotency is mandatory for retries
- DB constraints are final safety layer
- Concurrency is always present
- Transactions ensure local consistency
- Distributed systems require different strategies

---

## 🚀 Future Improvements

- Event-driven architecture (simulate Kafka)
- Retry mechanisms for failed updates
- Saga pattern implementation
- Separate microservices (Order / Payment)
- Webhook simulation for external payments

---

## 📌 Author Note

This project is built to **develop deep backend intuition**.

The focus is on:

- Understanding failure scenarios
- Designing safe systems
- Thinking beyond CRUD APIs

---

## ⭐ If You’re Reviewing This Project

Focus on:

- How failures are handled
- How consistency is maintained
- How edge cases are considered

---

## 🙌 Final Thought

> "Backend engineering is not about APIs.
> It is about handling failure correctly."

---
