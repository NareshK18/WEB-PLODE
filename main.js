// main.js
function connectToWiFi(ssid, password) {
  console.log(`Connecting to WiFi: ${ssid}`);
  if (!ssid || !password) {
    //throw new Error("Missing WiFi credentials");
  }
  return true;
}

function blinkLED(times) {
  for (let i = 0; i < times; i++) {
    console.log("LED ON");
    console.log("LED OFF");
  }
}

// Example usage
connectToWiFi("ESP32_Hotspot", "12345678");
blinkLED(3);
