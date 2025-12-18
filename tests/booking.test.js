const request = require("supertest");
const app = require("../app");


describe("Bookings API", () => {
  let roomId;

  beforeEach(async () => {
    const roomRes = await request(app).post("/rooms").send({
      name: "Meeting Room",
      capacity: 6,
      floor: 1
    });

    roomId = roomRes.body.id;
  });

  it("should create a booking", async () => {
    const res = await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "key-1")
      .send({
        roomId,
        title: "Team Sync",
        organizerEmail: "test@example.com",
        startTime: "2025-01-10T10:00:00Z",
        endTime: "2025-01-10T11:00:00Z"
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.status).toBe("confirmed");
  });

  it("should prevent overlapping bookings", async () => {
    await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "key-2")
      .send({
        roomId,
        title: "First Meeting",
        organizerEmail: "a@test.com",
        startTime: "2025-01-10T12:00:00Z",
        endTime: "2025-01-10T13:00:00Z"
      });

    const res = await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "key-3")
      .send({
        roomId,
        title: "Overlap Meeting",
        organizerEmail: "b@test.com",
        startTime: "2025-01-10T12:30:00Z",
        endTime: "2025-01-10T13:30:00Z"
      });

    expect(res.statusCode).toBe(409);
  });

  it("should support idempotency", async () => {
    const payload = {
      roomId,
      title: "Idempotent Meeting",
      organizerEmail: "idempotent@test.com",
      startTime: "2025-01-11T10:00:00Z",
      endTime: "2025-01-11T11:00:00Z"
    };

    const res1 = await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "same-key")
      .send(payload);

    const res2 = await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "same-key")
      .send(payload);

    expect(res1.body.id).toBe(res2.body.id);
  });

});
