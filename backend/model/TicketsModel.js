const { model } = require("mongoose");

const { TicketsSchema } = require("../schemas/TicketsSchema");

const TicketsModel = model("ticket", TicketsSchema);

module.exports = { TicketsModel };
