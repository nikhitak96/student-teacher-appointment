// Listen for form submission to add teacher
document.getElementById("addTeacherForm").addEventListener("submit", async function (e) {
  e.preventDefault();

  const name = document.getElementById("teacherName").value;
  const email = document.getElementById("teacherEmail").value;
  const department = document.getElementById("department").value;
  const subject = document.getElementById("subject").value;
  const password = document.getElementById("teacherPassword").value;

  try {
    const userCredential = await auth.createUserWithEmailAndPassword(email, password);
    const uid = userCredential.user.uid;

    await db.collection("teachers").doc(uid).set({
      name,
      email,
      department,
      subject,
      uid
    });

    logAction("Add Teacher", "admin", `Teacher ${name} added with UID: ${uid}`);
    alert("Teacher added successfully");
    document.getElementById("addTeacherForm").reset();
    loadTeachers();
  } catch (error) {
    alert("Error adding teacher: " + error.message);
  }
});

// Load pending student approvals
function loadPendingStudents() {
  const list = document.getElementById("pendingStudentsList");
  list.innerHTML = '';

  db.collection("students").where("approved", "==", false).get().then(snapshot => {
    snapshot.forEach(doc => {
      const data = doc.data();
      const li = document.createElement("li");
      li.textContent = `${data.name} (${data.email})`;

      const approveBtn = document.createElement("button");
      approveBtn.textContent = "Approve";
      approveBtn.onclick = () => approveStudent(doc.id, data.name);

      li.appendChild(approveBtn);
      list.appendChild(li);
    });
  });
}

// Approve student
function approveStudent(id, name) {
  db.collection("students").doc(id).update({ approved: true })
    .then(() => {
      logAction("Approve Student", "admin", `Approved student ${name}`);
      alert("Student approved");
      loadPendingStudents();
    });
}

// Load all teachers
function loadTeachers() {
  const list = document.getElementById("teacherList");
  list.innerHTML = '';

  db.collection("teachers").get().then(snapshot => {
    snapshot.forEach(doc => {
      const data = doc.data();
      const li = document.createElement("li");
      li.textContent = `${data.name} - ${data.department} - ${data.subject} (${data.email})`;

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.onclick = () => deleteTeacher(doc.id, data.name);

      li.appendChild(deleteBtn);
      list.appendChild(li);
    });
  });
}

// Delete teacher
function deleteTeacher(id, name) {
  db.collection("teachers").doc(id).delete().then(() => {
    logAction("Delete Teacher", "admin", `Deleted teacher ${name}`);
    alert("Teacher deleted");
    loadTeachers();
  });
}

// Initial Load & Button Events
window.onload = () => {
  loadPendingStudents();
  loadTeachers();

  // Logout button
  document.getElementById("logoutBtn").addEventListener("click", () => {
    auth.signOut().then(() => {
      alert("Logged out successfully.");
      window.location.href = "index.html";
    }).catch((error) => {
      alert("Error logging out: " + error.message);
    });
  });

  // Back to Main Page button
  document.getElementById("backBtn").addEventListener("click", () => {
    window.location.href = "index.html";
  });
};
