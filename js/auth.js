// Student registration
document.getElementById('registerForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const name = document.getElementById('studentName').value;
  const email = document.getElementById('registerEmail').value;
  const password = document.getElementById('registerPassword').value;

  auth.createUserWithEmailAndPassword(email, password)
    .then(userCredential => {
      const user = userCredential.user;
      db.collection('students').doc(user.uid).set({
        name,
        email,
        role: 'student',
        approved: false,
      });
      alert("Registered! Wait for admin approval.");
    })
    .catch(err => alert(err.message));
});

// Login
document.getElementById('loginForm').addEventListener('submit', function (e) {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;
  const role = document.getElementById('loginRole').value;

  auth.signInWithEmailAndPassword(email, password)
    .then(userCredential => {
      const uid = userCredential.user.uid;

      if (role === "student") {
        db.collection('students').doc(uid).get().then(doc => {
          if (doc.exists && doc.data().approved) {
            window.location.href = 'student.html';
          } else {
            alert("Student not approved yet!");
          }
        });
      } else if (role === "teacher") {
        db.collection('teachers').doc(uid).get().then(doc => {
          if (doc.exists) {
            window.location.href = 'teacher.html';
          } else {
            alert("Invalid teacher credentials.");
          }
        });
      } else if (role === "admin") {
        window.location.href = 'admin.html';
      }
    })
    .catch(err => alert(err.message));
});
