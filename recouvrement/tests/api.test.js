const request = require("supertest")

describe("GET /clients", () => {
 it("should return clients", async () => {
  const res = await request('http://localhost:4000').get("/clients")
  expect(res.statusCode).toBe(200)
  expect(res.body).toBeInstanceOf(Array)
 })
})

describe("POST /api/users/login", () => {
 it("should login user", async () => {
  const res = await request('http://localhost:4000')
   .post("/api/users/login")
   .send({ email: "admin@example.com", password: "password" })
  expect(res.statusCode).toBe(200)
  expect(res.body).toHaveProperty('token')
 })
})

describe("GET /api/users/stats", () => {
 it("should return stats for admin", async () => {
  const loginRes = await request('http://localhost:4000')
   .post("/api/users/login")
   .send({ email: "admin@example.com", password: "password" })
  const token = loginRes.body.token

  const res = await request('http://localhost:4000')
   .get("/api/users/stats")
   .set('Authorization', `Bearer ${token}`)
  expect(res.statusCode).toBe(200)
  expect(res.body).toHaveProperty('totalClients')
 })
})