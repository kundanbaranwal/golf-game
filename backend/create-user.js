const http = require("http");

const userData = JSON.stringify({
  name: "Test User",
  email: "testuser@example.com",
  password: "password123",
  charity_id: 1,
  charity_percentage: 15,
});

const options = {
  hostname: "localhost",
  port: 5000,
  path: "/api/auth/signup",
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": userData.length,
  },
};

const req = http.request(options, (res) => {
  let data = "";

  res.on("data", (chunk) => {
    data += chunk;
  });

  res.on("end", () => {
    try {
      const result = JSON.parse(data);
      console.log("✅ User created successfully!");
      console.log(JSON.stringify(result, null, 2));
    } catch (e) {
      console.log("Response:", data);
    }
  });
});

req.on("error", (error) => {
  console.error("❌ Error:", error.message);
});

req.write(userData);
req.end();
