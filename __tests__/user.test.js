const request = require("supertest");
const app = require("../app");

jest.mock("../models/user.model", () => ({
  create: jest.fn(),
}));

const User = require("../models/user.model");

describe("POST /users", () => {
  afterEach(() => jest.clearAllMocks());

  test("returns 400 when email is missing", async () => {
    // Without the fix, User.create is called with incomplete data and Mongoose
    // throws a ValidationError — caught and returned as 500. The mock simulates
    // that by throwing the same error Mongoose would produce.
    User.create.mockRejectedValue(
      new Error("User validation failed: email: Path `email` is required.")
    );

    const res = await request(app)
      .post("/users")
      .send({ name: "Ada" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(400);
    expect(res.body.message).toBe("email is required");
  });

  test("returns 201 when all required fields are provided", async () => {
    User.create.mockResolvedValue({
      _id: "507f1f77bcf86cd799439011",
      name: "Ada",
      email: "ada@example.com",
    });

    const res = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@example.com" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(201);
    expect(res.body.email).toBe("ada@example.com");
  });

  test("returns 500 when database operation fails", async () => {
    User.create.mockRejectedValue(new Error("Database error"));

    const res = await request(app)
      .post("/users")
      .send({ name: "Ada", email: "ada@example.com" })
      .set("Content-Type", "application/json");

    expect(res.status).toBe(500);
  });
});
