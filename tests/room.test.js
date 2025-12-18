const request = require("supertest");
const app = require("../app");


describe("Rooms API", () => {

  it("should create a room", async () => {
    const res = await request(app)
      .post("/rooms")
      .send({
        name: "Conference Room A",
        capacity: 10,
        floor: 1,
        amenities: ["tv", "whiteboard"]
      });

    expect(res.statusCode).toBe(201);
    expect(res.body).toHaveProperty("id");
  });

  it("should list rooms", async () => {
    await request(app).post("/rooms").send({
      name: "Room B",
      capacity: 5,
      floor: 2
    });

    const res = await request(app).get("/rooms");

    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

});
