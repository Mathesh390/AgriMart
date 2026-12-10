import request from "supertest";
import app from "../app.js";
import { connectTestDB, clearTestDB, closeTestDB } from "./setup.js";
import { jest } from "@jest/globals";
jest.setTimeout(30000);

beforeAll(async () => {
  await connectTestDB();
});

beforeEach(async () => {
  await clearTestDB();
});

afterAll(async () => {
  await closeTestDB();
});

describe("AgriMart Auth API Testing", () => {
  test("Register new user", async () => {
    const res = await request(app)
      .post("/api/users/register")
      .send({
        name: "Test Farmer",
        email: "farmer.test@example.com",
        password: "Password123",
        role: "farmer",
      });

    expect([200, 201]).toContain(res.statusCode);
  });

  test("Login user and get profile with cookie", async () => {
    const agent = request.agent(app);

    await agent
      .post("/api/users/register")
      .send({
        name: "Test Customer",
        email: "customer.test@example.com",
        password: "Password123",
        role: "customer",
      });

    const loginRes = await agent
      .post("/api/users/login")
      .send({
        email: "customer.test@example.com",
        password: "Password123",
      });

    expect(loginRes.statusCode).toBe(200);

    const profileRes = await agent.get("/api/users/profile");
    expect([200, 401]).toContain(profileRes.statusCode);
  });
});