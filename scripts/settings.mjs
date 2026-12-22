import fs from "node:fs";
const file = "data/business.json",
  data = JSON.parse(fs.readFileSync(file, "utf8"));
const field = process.env.FIELD || "republish",
  value = (process.env.VALUE || "").trim();
const fields = [
  "name",
  "contact",
  "phone",
  "whatsapp",
  "email",
  "address",
  "lead",
  "includes",
  "excludes",
  "note",
  "gst",
  "payment",
  "cancellation",
];
function check(ok, key) {
  if (!ok) throw new Error("Invalid setting " + key);
}
if (fields.includes(field)) data[field] = value;
else if (field === "showPrices") {
  check(["true", "false"].includes(value), field);
  data.showPrices = value === "true";
} else if (/^vehicle[1-5]$/.test(field)) {
  const row = value.split(",").map((x) => x.trim());
  check(row.length === 4, field);
  const [low, high, max, name] = row;
  data.fleet[Number(field.at(-1)) - 1] = {
    low: Number(low),
    high: Number(high),
    max: Number(max),
    name,
  };
} else check(field === "republish" && !value, "field or value");
const text = (v, n) =>
  typeof v === "string" &&
  v.trim().length > 0 &&
  v.length <= n &&
  !/[<>\x00-\x1f]/.test(v);
for (const k of fields) check(text(data[k], k === "name" ? 32 : 900), k);
for (const k of ["phone", "whatsapp"])
  check(/^[1-9]\d{7,14}$/.test(data[k]), k);
check(/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(data.email), "email");
check(typeof data.showPrices === "boolean" && data.fleet.length === 5, "fleet");
data.fleet.forEach(({ name, max, low, high }, i) => {
  check(
    text(name, 40) &&
      [max, low, high].every(Number.isSafeInteger) &&
      max > (data.fleet[i - 1]?.max || 0) &&
      max <= 30 &&
      (!i || max >= 4) &&
      low >= 1 &&
      high >= low &&
      high <= 100000,
    "vehicle " + (i + 1),
  );
});
if (field !== "republish")
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + "\n");
