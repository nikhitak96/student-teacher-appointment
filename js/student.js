let currentStudent = null;

auth.onAuthStateChanged(user => {
  if (user) {
    currentStudent = user;
    loadAppointments(user.uid);
  }
});

// Search Teachers by department
function searchTeachers() {
  const dept = document.getElementById("searchDept").value.toLowerCase();
  const list = document.getElementById("teacherResults");
  list.innerHTML = '';

  db.collection("teachers").where("department", "==", dept).get().then(snapshot => {
    snapshot.forEach(doc => {
      const data = doc.data();
      const li = document.createElement("li");
      li.innerHTML = `
        ${data.name} - ${data.subject}
        <button onclick="bookSlot('${doc.id}')">Book</button>
      `;
      list.appendChild(li);
    });
  });
}

// Book Appointment Slot
function bookSlot(teacherId) {
  db.collection("appointments")
    .where("teacherId", "==", teacherId)
    .where("status", "==", "available")
    .limit(1)
    .get()
    .then(snapshot => {
      if (!snapshot.empty) {
        const slot = snapshot.docs[0];
        db.collection("appointments").doc(slot.id).update({
          status: "booked",
          studentId: currentStudent.uid
        }).then(() => {
          logAction("Book Appointment", "student", `Booked with teacher ${teacherId}`);
          alert("Appointment Booked!");
          loadAppointments(currentStudent.uid);
        });
      } else {
        alert("No available slots.");
      }
    });
}

// Load student appointments
function loadAppointments(studentId) {
  const list = document.getElementById("studentAppointments");
  list.innerHTML = '';

  db.collection("appointments")
    .where("studentId", "==", studentId)
    .get()
    .then(snapshot => {
      snapshot.forEach(doc => {
        const data = doc.data();
        const li = document.createElement("li");
        li.textContent = `${new Date(data.time).toLocaleString()} - ${data.status}`;
        list.appendChild(li);
      });
    });
}

// Send Message
function sendMessage() {
  const email = document.getElementById("teacherEmail").value;
  const text = document.getElementById("messageText").value;

  db.collection("teachers").where("email", "==", email).get().then(snapshot => {
    if (!snapshot.empty) {
      const toId = snapshot.docs[0].id;
      db.collection("messages").add({
        from: currentStudent.uid,
        fromName: currentStudent.email,
        to: toId,
        text
      }).then(() => {
        logAction("Send Message", "student", `Message sent to ${email}`);
        alert("Message sent!");
      });
    } else {
      alert("Teacher not found.");
    }
  });
}

function logout() {
  auth.signOut().then(() => {
    window.location.href = 'index.html';
  });
}
