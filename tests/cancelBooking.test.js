const request = require("supertest");
const app = require("../app");


describe("Cancel Booking", () => {
  let bookingId;

  beforeEach(async () => {
    const roomRes = await request(app).post("/rooms").send({
      name: "Cancel Room",
      capacity: 8,
      floor: 1
    });

    const bookingRes = await request(app)
      .post("/bookings")
      .set("Idempotency-Key", "cancel-key")
      .send({
        roomId: roomRes.body.id,
        title: "Cancelable Meeting",
        organizerEmail: "cancel@test.com",
        startTime: "2025-01-20T10:00:00Z",
        endTime: "2025-01-20T11:00:00Z"
      });

    bookingId = bookingRes.body.id;
  });

  it("should cancel a booking within grace period", async () => {
    const res = await request(app)
      .delete(`/bookings/${bookingId}/cancel`);

    expect(res.statusCode).toBe(200);
    expect(res.body.status).toBe("cancelled");
  });

});
