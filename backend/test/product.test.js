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

async function createAuthenticatedAgent() {
  const agent = request.agent(app);

  await agent
    .post("/api/users/register")
    .send({
      name: "Test Farmer",
      email: "farmer.product.test@example.com",
      password: "Password123",
      role: "farmer",
    });

  const loginRes = await agent
    .post("/api/users/login")
    .send({
      email: "farmer.product.test@example.com",
      password: "Password123",
    });

  return { agent, loginRes };
}

describe("AgriMart Product API Testing", () => {
  test("Get all products", async () => {
    const { agent, loginRes } = await createAuthenticatedAgent();
    const token = loginRes.body?.token;

    const req = agent.get("/api/products");
    if (token) {
      req.set("Authorization", `Bearer ${token}`);
    }

    const res = await req;
    expect(res.statusCode).toBe(200);
  });

  test("Create product", async () => {
    const { agent, loginRes } = await createAuthenticatedAgent();
    const token = loginRes.body?.token;

    const newProduct = {
      productName: "Fresh Tomatoes",
      category: "Vegetables",
      price: 40,
      quantity: 25,
    };

    const req = agent.post("/api/products").send(newProduct);
    if (token) {
      req.set("Authorization", `Bearer ${token}`);
    }

    const res = await req;
    expect(res.statusCode).toBe(201);
  });

  test("Update product", async () => {
    const { agent, loginRes } = await createAuthenticatedAgent();
    const token = loginRes.body?.token;

    const postReq = agent.post("/api/products").send({
      productName: "Red Rice",
      category: "Grains",
      price: 60,
      quantity: 50,
    });
    if (token) {
      postReq.set("Authorization", `Bearer ${token}`);
    }
    const created = await postReq;

    const productId =
      created.body._id || created.body.product?._id || created.body.data?._id;

    const putReq = agent.put(`/api/products/${productId}`).send({
      productName: "Red Rice",
      category: "Grains",
      price: 65,
      quantity: 45,
    });
    if (token) {
      putReq.set("Authorization", `Bearer ${token}`);
    }

    const res = await putReq;
    expect([200, 201]).toContain(res.statusCode);
  });

  test("Delete product", async () => {
    const { agent, loginRes } = await createAuthenticatedAgent();
    const token = loginRes.body?.token;

    const postReq = agent.post("/api/products").send({
      productName: "Bananas",
      category: "Fruits",
      price: 30,
      quantity: 40,
    });
    if (token) {
      postReq.set("Authorization", `Bearer ${token}`);
    }
    const created = await postReq;

    const productId =
      created.body._id || created.body.product?._id || created.body.data?._id;

    const delReq = agent.delete(`/api/products/${productId}`);
    if (token) {
      delReq.set("Authorization", `Bearer ${token}`);
    }

    const res = await delReq;
    expect([200, 201]).toContain(res.statusCode);
  });
});