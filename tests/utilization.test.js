const request = require("supertest");
const app = require("../app");

describe("Room Utilization Report", () => {

  it("should return utilization report", async () => {
    await request(app).post("/rooms").send({
      name: "Util Room",
      capacity: 10,
      floor: 1
    });

    const res = await request(app)
      .get("/reports/utilization");

    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

});
