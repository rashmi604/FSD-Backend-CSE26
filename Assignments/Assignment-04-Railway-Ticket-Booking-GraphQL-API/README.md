# Assignment 4: Railway Ticket Booking GraphQL API

## Objective
Build a multi-relational GraphQL API using **Express** and **`express-graphql`** (with GraphiQL enabled) to manage trains, passengers, and ticket bookings with nested queries, enums, and seat-availability validation.

## Schema Types
- **`SeatClass` (Enum)**: `SLEEPER`, `AC_3`, `AC_2`
- **`Train`**: `id`, `trainNumber`, `name`, `source`, `destination`, `availableSeats`
- **`Passenger`**: `id`, `name`, `age`, `bookings` (nested)
- **`Booking`**: `pnr`, `train` (nested), `passenger` (nested), `seatClass`, `status`
- **`BookingInput`**: `trainId`, `passengerId`, `seatClass`

## How to Run
```bash
npm install
npm start
```
Open GraphiQL at `http://localhost:4000/graphql`.

## Sample Operations

### 1. Search Trains
```graphql
query {
  searchTrains(source: "Mumbai", destination: "New Delhi") {
    id
    trainNumber
    name
    availableSeats
  }
}
```

### 2. Fetch Booking by PNR (Nested)
```graphql
query {
  bookingByPNR(pnr: "PNR1001") {
    pnr
    seatClass
    status
    train {
      trainNumber
      name
      availableSeats
    }
    passenger {
      name
      age
      bookings {
        pnr
        status
      }
    }
  }
}
```

### 3. Book Ticket (Mutation)
```graphql
mutation {
  bookTicket(input: { trainId: "T2", passengerId: "P2", seatClass: AC_2 }) {
    pnr
    status
    seatClass
    train {
      name
      availableSeats
    }
    passenger {
      name
    }
  }
}
```

### 4. Cancel Ticket (Mutation)
```graphql
mutation {
  cancelTicket(pnr: "PNR1002") {
    pnr
    status
    train {
      name
      availableSeats
    }
  }
}
```

> Train `T3` starts with `availableSeats: 0` so you can immediately verify the seat-availability validation error.
