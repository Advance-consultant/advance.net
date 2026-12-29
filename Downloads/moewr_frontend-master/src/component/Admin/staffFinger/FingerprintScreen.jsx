import { useEffect, useState } from "react";
import axios from "axios";
import { io } from "socket.io-client";
import { API_URL, SOCKET_URL } from "/src/lib/apiConfig";

const API = API_URL;
const SOCKET_ENDPOINT = SOCKET_URL;

export default function FingerprintScreen() {
  const [message, setMessage] = useState("PLACE YOUR FINGER");
  const [color, setColor] = useState("text-white");

  useEffect(() => {
    // 🔥 connect socket
    const socket = io(SOCKET_ENDPOINT);

    socket.on("connect", () => {});

    socket.on("attendance_update", async () => {

      try {
        const res = await axios.get(`${API}/attendance/today`);
        const last = res.data[0];

        if (!last) return;

        const name = last.employee?.name || "EMPLOYEE";

        if (last.checkOut) {
          setMessage(`GOODBYE ${name}`);
          setColor("text-red-400");
        } else {
          setMessage(`WELCOME ${name}`);
          setColor("text-green-400");
        }

        // ⏱ reset after 5 seconds
        setTimeout(() => {
          setMessage("PLACE YOUR FINGER");
          setColor("text-white");
        }, 5000);

      } catch (err) {
        console.error(err);
      }
    });

    return () => socket.disconnect();
  }, []);

  return (
    <div className="h-screen flex items-center justify-center bg-black">
      <h1
        className={`text-6xl md:text-7xl font-bold ${color} animate-pulse text-center`}
      >
        {message}
      </h1>
    </div>
  );
}