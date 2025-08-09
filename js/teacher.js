auth.onAuthStateChanged(user => {
  if (user) {
    loadAppointments(user.uid);
    loadMessages(user.uid);
  }
});

// Schedule Appointment Slot
document.getElementById("scheduleForm").addEventListener("submit", function (e) {
  e.preventDefault();
  const time = document.getElementById("scheduleTime").value;
  const purpose = document.getElementById("schedulePurpose").value;
  const uid = auth.currentUser.uid;

  db.collection("appointments").add({
    teacherId: uid,
    time,
    purpose,
    status: "available"
  }).then(() => {
    logAction("Create Appointment Slot", "teacher", `Time: ${time}`);
    alert("Appointment slot added");
    document.getElementById("scheduleForm").reset();
    loadAppointments(uid);
  });
});

// Load Appointments
function loadAppointments(teacherId) {
  const list = document.getElementById("appointmentList");
  list.innerHTML = '';

  db.collection("appointments")
    .where("teacherId", "==", teacherId)
    .get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        const data = doc.data();
        const li = document.createElement("li");
        li.textContent = `${new Date(data.time).toLocaleString()} - ${data.status}`;

        if (data.status === "booked") {
          const approveBtn = document.createElement("button");
          approveBtn.textContent = "Complete";
          approveBtn.onclick = () => completeAppointment(doc.id);
          li.appendChild(approveBtn);
        }

        list.appendChild(li);
      });
    });
}

function completeAppointment(appointmentId) {
  db.collection("appointments").doc(appointmentId).update({ status: "completed" })
    .then(() => {
      logAction("Complete Appointment", "teacher", `Appointment ${appointmentId}`);
      loadAppointments(auth.currentUser.uid);
    });
}

// Load Messages
function loadMessages(teacherId) {
  const list = document.getElementById("messageList");
  list.innerHTML = '';

  db.collection("messages")
    .where("to", "==", teacherId)
    .get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        const data = doc.data();
        const li = document.createElement("li");
        li.textContent = `${data.fromName}: ${data.text}`;
        list.appendChild(li);
      });
    });
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = 'index.html';
  });
}
