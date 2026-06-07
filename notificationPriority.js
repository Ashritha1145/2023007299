const axios = require("axios");
const fs = require("fs");

const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJNYXBDbGFpbXMiOnsiYXVkIjoiaHR0cDovLzIwLjI0NC41Ni4xNDQvZXZhbHVhdGlvbi1zZXJ2aWNlIiwiZW1haWwiOiJhc3Jpbml2YThAZ2l0YW0uaW4iLCJleHAiOjE3ODA4MTgyODksImlhdCI6MTc4MDgxNzM4OSwiaXNzIjoiQWZmb3JkIE1lZGljYWwgVGVjaG5vbG9naWVzIFByaXZhdGUgTGltaXRlZCIsImp0aSI6ImNiNjUzNWIwLTE0NGMtNDhiNC04MDM2LWMxYjI2NzcyNmExYSIsImxvY2FsZSI6ImVuLUlOIiwibmFtZSI6ImFzaHJpdGhhIiwic3ViIjoiN2Q3OTg3M2EtN2MxYy00MmJiLTlmNjItYWI1YjE1Nzg3YmUzIn0sImVtYWlsIjoiYXNyaW5pdmE4QGdpdGFtLmluIiwibmFtZSI6ImFzaHJpdGhhIiwicm9sbE5vIjoiMjAyMzAwNzI5OSIsImFjY2Vzc0NvZGUiOiJ3Z0t0Z1oiLCJjbGllbnRJRCI6IjdkNzk4NzNhLTdjMWMtNDJiYi05ZjYyLWFiNWIxNTc4N2JlMyIsImNsaWVudFNlY3JldCI6IkNqZ0R4WXlkVkpxYXZLQkEifQ._2kylOMivdIAztuZJz2w_CscAtkYsj0HUOOcoqMrwG8";

async function getTopNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }
    );

    const notifications =
      response.data.notifications || response.data;
      const priority = {
  Placement: 3,
  Result: 2,
  Event: 1
};

const top10 = notifications
  .sort((a, b) => {
    if ((priority[b.Type] || 0) !== (priority[a.Type] || 0)) {
      return (priority[b.Type] || 0) - (priority[a.Type] || 0);
    }

    return new Date(b.Timestamp) - new Date(a.Timestamp);
  })
  .slice(0, 10);
console.log("TOP 10 PRIORITY NOTIFICATIONS");
console.log(JSON.stringify(top10, null, 2));

fs.writeFileSync(
  "output.json",
  JSON.stringify(top10, null, 2)
);


  } catch (error) {
    console.error(error.response?.data || error.message);
  }
}
getTopNotifications();