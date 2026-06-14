const express = require("express");
const nodemailer = require("nodemailer");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("AutoScout Sender Backend is running ✅");
});

app.post("/send-email", async (req, res) => {
  const { email, appPassword, from, to, subject, body } = req.body;

  if (!email || !appPassword || !to || !subject || !body) {
    return res.status(400).json({ error: "Missing required fields" });
  }

  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: email,
        pass: appPassword,
      },
    });

    await transporter.sendMail({
      from: from || email,
      to,
      subject,
      text: body,
    });

    res.json({ success: true });
  } catch (err) {
    console.error("Send error:", err.message);
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
