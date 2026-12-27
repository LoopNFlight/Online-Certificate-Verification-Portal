async function fetchCertificates() {
  try {
    const res = await fetch("certificates.json");
    if (!res.ok) {
      throw new Error(`HTTP error! status: ${res.status}`);
    }
    const data = await res.json();
    console.log("Fetched Certificates:", data); // Debugging line
    return data;
  } catch (error) {
    console.error("Failed to load certificates.json:", error);
    throw error;
  }
}



async function verifyManual() {
  const inputEl = document.getElementById("certId");
  if (!inputEl) {
    console.warn("Input field with ID 'certId' is missing.");
    return;
  }
  const certId = inputEl.value.trim().toUpperCase();
  if (certId) displayCertificate(certId);
}


async function verifyFromURL() {
  const params = new URLSearchParams(window.location.search);
  const certId = params.get("cert")?.toUpperCase();
  if (certId) displayCertificate(certId);
}

async function displayCertificate(certId) {
  const resultDiv = document.getElementById("result");
  if (!resultDiv) return;

  try {
    const certificates = await fetchCertificates();
    const cert = certificates.find(c => c.id === certId);

    if (cert) {
      const certURL = `${window.location.origin}/verify.html?cert=${cert.id}`;
      const programLabel = cert.course ? "Course" : "Practical Training Domain";
      const programValue = cert.course || cert.internship_domain || "Cloud Computing";

      resultDiv.className = "success";
      resultDiv.innerHTML = `
        <h3>Certificate Verification: ✅ Valid Certificate</h3>
        <br>
        <p><strong>Certificate ID :</strong> <strong>${cert.id}</strong></p>
        <p><strong>Recipient Name :</strong> <strong>${cert.name}</strong></p>
        <p><strong>${programLabel} :</strong> ${programValue}</p>
        <p><strong>Duration:</strong> ${cert.duration}</p>
        <p><strong>Issue Date:</strong> ${cert.date}</p>
        <p><strong>Issued By:</strong> ${cert.issued_by}</p>
        <br>
        <p>If you have any questions or need further assistance, please contact us:</p>
        <p>Email: <a href="mailto:codeclimbedtech@gmail.com">codeclimbedtech@gmail.com</a></p>
        <p>Phone: +91-91765-77799</p>
        <p>Website: <a href="https://www.codeclimb.com" target="_blank">www.codeclimb.com</a></p>
      `;
      generateQRCode(certURL);
    } else {
      resultDiv.className = "error";
      resultDiv.innerHTML = "<p>❌ Certificate not found.</p>";
    }
  } catch (err) {
    resultDiv.className = "error";
    resultDiv.innerHTML = `<p>⚠️ Error verifying certificate. Please try again later.</p>`;
  }
}


function generateQRCode(text) {
  const qrcodeCanvas = document.getElementById("qrcode");
  if (!qrcodeCanvas) {
    console.warn("⚠️ QR Code canvas with id 'qrcode' not found in DOM.");
    return;
  }

  if (typeof QRCode === "undefined") {
    console.error("❌ QRCode library is not loaded.");
    return;
  }

  QRCode.toCanvas(qrcodeCanvas, text, function (error) {
    if (error) {
      console.error("QR Code generation failed:", error);
    }
  });
}
