const express = require("express");
const { graphqlHTTP } = require("express-graphql");
const {
  GraphQLSchema,
  GraphQLObjectType,
  GraphQLInputObjectType,
  GraphQLEnumType,
  GraphQLList,
  GraphQLNonNull,
  GraphQLID,
  GraphQLString,
  GraphQLInt,
  GraphQLError,
} = require("graphql");

const app = express();
const PORT = process.env.PORT || 4000;

// --- In-Memory Relational Data ---
const trains = [
  {
    id: "T1",
    trainNumber: "12951",
    name: "Mumbai Rajdhani Express",
    source: "Mumbai",
    destination: "New Delhi",
    availableSeats: 5,
  },
  {
    id: "T2",
    trainNumber: "12002",
    name: "Bhopal Shatabdi Express",
    source: "New Delhi",
    destination: "Bhopal",
    availableSeats: 1,
  },
  {
    id: "T3",
    trainNumber: "12301",
    name: "Howrah Rajdhani Express",
    source: "Howrah",
    destination: "New Delhi",
    availableSeats: 0, // Useful to verify seat-unavailable error immediately
  },
  {
    id: "T4",
    trainNumber: "12952",
    name: "Tejas Rajdhani Express",
    source: "New Delhi",
    destination: "Mumbai",
    availableSeats: 8,
  },
];

const passengers = [
  { id: "P1", name: "Rashmi Rajput", age: 20 },
  { id: "P2", name: "Aarav Sharma", age: 22 },
  { id: "P3", name: "Priya Verma", age: 21 },
];

const bookings = [
  {
    pnr: "PNR1001",
    trainId: "T1",
    passengerId: "P1",
    seatClass: "AC_3",
    status: "CONFIRMED",
  },
];

let pnrCounter = 1002;
let passengerCounter = 4;

// --- GraphQL Types & Enums ---
const SeatClassEnum = new GraphQLEnumType({
  name: "SeatClass",
  description: "Available travel classes",
  values: {
    SLEEPER: { value: "SLEEPER" },
    AC_3: { value: "AC_3" },
    AC_2: { value: "AC_2" },
  },
});

const BookingStatusEnum = new GraphQLEnumType({
  name: "BookingStatus",
  values: {
    CONFIRMED: { value: "CONFIRMED" },
    CANCELLED: { value: "CANCELLED" },
  },
});

const TrainType = new GraphQLObjectType({
  name: "Train",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    trainNumber: { type: new GraphQLNonNull(GraphQLString) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    source: { type: new GraphQLNonNull(GraphQLString) },
    destination: { type: new GraphQLNonNull(GraphQLString) },
    availableSeats: { type: new GraphQLNonNull(GraphQLInt) },
  }),
});

const PassengerType = new GraphQLObjectType({
  name: "Passenger",
  fields: () => ({
    id: { type: new GraphQLNonNull(GraphQLID) },
    name: { type: new GraphQLNonNull(GraphQLString) },
    age: { type: new GraphQLNonNull(GraphQLInt) },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: (passenger) =>
        bookings.filter((b) => b.passengerId === passenger.id),
    },
  }),
});

const BookingType = new GraphQLObjectType({
  name: "Booking",
  fields: () => ({
    pnr: { type: new GraphQLNonNull(GraphQLString) },
    train: {
      type: new GraphQLNonNull(TrainType),
      resolve: (booking) => trains.find((t) => t.id === booking.trainId),
    },
    passenger: {
      type: new GraphQLNonNull(PassengerType),
      resolve: (booking) => passengers.find((p) => p.id === booking.passengerId),
    },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
    status: { type: new GraphQLNonNull(BookingStatusEnum) },
  }),
});

const BookingInputType = new GraphQLInputObjectType({
  name: "BookingInput",
  fields: {
    trainId: { type: new GraphQLNonNull(GraphQLID) },
    passengerId: { type: new GraphQLNonNull(GraphQLID) },
    seatClass: { type: new GraphQLNonNull(SeatClassEnum) },
  },
});

// --- Root Query ---
const RootQueryType = new GraphQLObjectType({
  name: "Query",
  fields: {
    trains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      resolve: () => trains,
    },
    passengers: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(PassengerType))),
      resolve: () => passengers,
    },
    bookings: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(BookingType))),
      resolve: () => bookings,
    },
    searchTrains: {
      type: new GraphQLNonNull(new GraphQLList(new GraphQLNonNull(TrainType))),
      args: {
        source: { type: GraphQLString },
        destination: { type: GraphQLString },
      },
      resolve: (_, { source, destination }) =>
        trains.filter((t) => {
          const matchSource = source
            ? t.source.toLowerCase().includes(source.trim().toLowerCase())
            : true;
          const matchDest = destination
            ? t.destination.toLowerCase().includes(destination.trim().toLowerCase())
            : true;
          return matchSource && matchDest;
        }),
    },
    bookingByPNR: {
      type: BookingType,
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find(
          (b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase()
        );
        if (!booking) {
          throw new GraphQLError(`Booking with PNR '${pnr}' not found`);
        }
        return booking;
      },
    },
  },
});

// --- Root Mutation ---
const RootMutationType = new GraphQLObjectType({
  name: "Mutation",
  fields: {
    addPassenger: {
      type: new GraphQLNonNull(PassengerType),
      args: {
        name: { type: new GraphQLNonNull(GraphQLString) },
        age: { type: new GraphQLNonNull(GraphQLInt) },
      },
      resolve: (_, { name, age }) => {
        if (age <= 0) {
          throw new GraphQLError("Passenger age must be greater than 0");
        }
        const passenger = {
          id: `P${passengerCounter++}`,
          name: name.trim(),
          age,
        };
        passengers.push(passenger);
        return passenger;
      },
    },
    bookTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        input: { type: new GraphQLNonNull(BookingInputType) },
      },
      resolve: (_, { input }) => {
        const { trainId, passengerId, seatClass } = input;

        const train = trains.find((t) => t.id === trainId);
        if (!train) {
          throw new GraphQLError(`Train with ID '${trainId}' not found`);
        }

        const passenger = passengers.find((p) => p.id === passengerId);
        if (!passenger) {
          throw new GraphQLError(`Passenger with ID '${passengerId}' not found`);
        }

        if (train.availableSeats <= 0) {
          throw new GraphQLError(
            `Booking failed: No seats available on ${train.name} (${train.trainNumber})`
          );
        }

        // Deduct seat and generate PNR
        train.availableSeats -= 1;
        const booking = {
          pnr: `PNR${pnrCounter++}`,
          trainId: train.id,
          passengerId: passenger.id,
          seatClass,
          status: "CONFIRMED",
        };
        bookings.push(booking);
        return booking;
      },
    },
    cancelTicket: {
      type: new GraphQLNonNull(BookingType),
      args: {
        pnr: { type: new GraphQLNonNull(GraphQLString) },
      },
      resolve: (_, { pnr }) => {
        const booking = bookings.find(
          (b) => b.pnr.toUpperCase() === pnr.trim().toUpperCase()
        );
        if (!booking) {
          throw new GraphQLError(`Booking with PNR '${pnr}' not found`);
        }
        if (booking.status === "CANCELLED") {
          throw new GraphQLError(`Booking '${booking.pnr}' is already cancelled`);
        }

        const train = trains.find((t) => t.id === booking.trainId);
        booking.status = "CANCELLED";
        if (train) {
          train.availableSeats += 1;
        }
        return booking;
      },
    },
  },
});

const schema = new GraphQLSchema({
  query: RootQueryType,
  mutation: RootMutationType,
});

app.get("/", (req, res) => {
  res.json({
    message: "Assignment 4 — Railway Ticket Booking GraphQL API",
    graphiql: `http://localhost:${PORT}/graphql`,
  });
});

app.use(
  "/graphql",
  graphqlHTTP({
    schema,
    graphiql: true,
    customFormatErrorFn: (err) => ({
      message: err.message,
      locations: err.locations,
      path: err.path,
    }),
  })
);

app.listen(PORT, () => {
  console.log(`Railway GraphQL API running at http://localhost:${PORT}/graphql`);
});
