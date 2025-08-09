# ✅ Student-Teacher Booking Appointment

A web-based system to manage appointment bookings between students and teachers using **HTML**, **CSS**, **JavaScript**, and **Firebase**.



## 🚀 Features

- **User Roles:** Student, Teacher, Admin  
- **Student:** Register, login, search teachers by department, book appointments, send messages  
- **Teacher:** Login, create appointment slots, manage appointments, view messages  
- **Admin:** Login, approve student registrations, add/update/delete teachers, manage teachers  
- **Authentication:** Email/password via Firebase Auth  
- **Database:** Firestore to store users, appointments, messages, and logs  
- **Logging:** Action logs stored in Firestore  
- **Responsive UI:** Clean and minimal design  


## ⚙️ Project Structure

student-teacher-appointment/
├── index.html # Login & Register page
├── admin.html # Admin dashboard
├── teacher.html # Teacher dashboard
├── student.html # Student dashboard
├── css/
│ └── style.css # Styling
├── js/
│ ├── firebase-config.js # Firebase initialization
│ ├── auth.js # Authentication logic
│ ├── admin.js # Admin functionalities
│ ├── teacher.js # Teacher functionalities
│ ├── student.js # Student functionalities
│ └── logger.js # Logging utility
└── README.md # This documentation


## 🔧 Firebase Setup Steps

1. Go to [Firebase Console](https://console.firebase.google.com) and create a new project named **student-teacher-appointment**.

2. Add a Web App to the project, copy the SDK config, and paste it into `js/firebase-config.js`.

3. Enable Email/Password Authentication under **Authentication > Sign-in method**.

4. Create a Firestore database in test mode.

5. Firestore collections used:

   - `students` (fields: `name`, `email`, `approved`, `role`)
   - `teachers` (fields: `name`, `email`, `department`, `subject`, `uid`)
   - `appointments` (fields: `teacherId`, `studentId`, `time`, `purpose`, `status`)
   - `messages` (fields: `from`, `fromName`, `to`, `text`)
   - `logs` (fields: `timestamp`, `action`, `userRole`, `description`)



## 🏃‍♂️ How to Run Locally

- Clone or download the project folder.

- Open the folder in VSCode.

- Use the **Live Server** extension or open `index.html` directly in a browser.

- Make sure `js/firebase-config.js` contains your Firebase project config.

- Start using the app by registering as a student or logging in as admin/teacher.



## 🔐 User Roles & Workflow

### Student

- Register with name, email, and password (approval required by Admin).
- Login after approval.
- Search for teachers by department.
- Book available appointment slots.
- Send messages to teachers.

### Teacher

- Account created by Admin.
- Login and create appointment slots.
- View, approve, or complete appointments.
- Read messages from students.

### Admin

- Login (manually created in Firebase Authentication).
- Approve student registrations.
- Add/update/delete teachers.
- View pending students and teacher list.



## ⚠️ Important Notes

- Admin users are created manually in Firebase Authentication (no UI for registration).
- Students must be approved by Admin before login.
- For production, tighten Firebase security rules accordingly.
- Customize CSS in `css/style.css` for UI improvements.

## Documentation

- [Low-Level Design (LLD)](docs\architecture.md)
- [System Architecture](docs\architecture.md)
- [Test Cases](docs\test-cases.md)



## 📚 Future Enhancements

- Role-based routing & guards
- Push notifications for new messages & appointments
- Calendar view & integrations
- UI enhancements with modern frameworks
- Extended profiles & analytics



## 👤 Author

**Nikhita Kerur**



