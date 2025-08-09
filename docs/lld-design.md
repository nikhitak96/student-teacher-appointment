Low-Level Design (LLD) Document
Project: Student-Teacher Booking Appointment System
1. Introduction
This document describes the Low-Level Design (LLD) for the Student-Teacher Booking Appointment system, including detailed module designs, database schema, data flows, and key algorithms.

2. System Overview
A web-based system to allow students to register, search teachers, book appointments, and send messages. Teachers can schedule appointment slots, view bookings, approve/cancel appointments, and view messages. Admin manages teacher records and approves student registrations.

3. Modules and Components
3.1 Authentication Module
->Handles login and registration using Firebase Authentication.

->Students can register and await admin approval.

->Admin and Teachers have predefined accounts and can login.

3.2 Admin Module
->Add, update, delete teacher accounts.

->Approve or reject student registrations.

->View all teachers.

->Log all actions performed.

3.3 Teacher Module
->Schedule new appointment slots.

->View, approve, and complete appointments.

->View messages from students.

->Logout functionality.

3.4 Student Module
Search teachers by department.

->Book available appointment slots.

->View booked appointments.

->Send messages to teachers.

->Logout functionality.

4. Data Design (Firestore Schema)
Collections:
* students

Fields: uid (doc ID), name, email, role: "student", approved (boolean)

* teachers

Fields: uid (doc ID), name, email, department, subject, role: "teacher"

* appointments

Fields: appointmentId (doc ID)

Fields: teacherId, studentId (optional), time (datetime), purpose (string), status (available/booked/completed)

* messages

Fields: messageId (doc ID)

Fields: from (uid), fromName, to (uid), text, timestamp

* logs

Fields: logId (doc ID)

Fields: timestamp, action, userRole, description

5. Workflow Details
5.1 Student Registration & Approval
->Student registers with email/password.

->Account created with approved: false.

->Admin views pending approvals and approves student (approved: true).

->Student can then login and access dashboard.

5.2 Admin Teacher Management
->Admin adds teachers with email, password, and details.

->Teacher accounts created in Firebase Auth and Firestore.

->Admin can delete teacher accounts.

->Admin views all teachers.

5.3 Teacher Appointment Scheduling
->Teacher creates appointment slots with date/time and purpose.

->Slots saved with status "available".

->Slots displayed on teacher dashboard.

5.4 Student Booking
->Student searches teachers by department.

->Student books an available slot — status updates to "booked" with studentId.

->Booking appears on both student and teacher dashboards.

5.5 Messaging
->Student sends messages to teacher by teacher email.

->Messages stored in Firestore with sender and receiver ids.

->Teacher views incoming messages.

6. Component Interfaces & Key Functions
6.1 Authentication (auth.js)
->createUserWithEmailAndPassword(email, password)

->signInWithEmailAndPassword(email, password)

6.2 Admin Functions (admin.js)

->addTeacher() – Adds teacher user in Auth + Firestore.

->loadPendingStudents() – Fetch students with approved=false.

->approveStudent(studentId) – Update approved to true.

->loadTeachers() – Fetch all teachers.

->deleteTeacher(teacherId) – Deletes teacher doc and user.

6.3 Teacher Functions (teacher.js)

->scheduleAppointmentSlot(time, purpose)

->loadAppointments(teacherId)

->completeAppointment(appointmentId)

->loadMessages(teacherId)

6.4 Student Functions (student.js)
->searchTeachers(department)

->bookSlot(teacherId)

->loadAppointments(studentId)

->sendMessage(toEmail, message)

6.5 Logging (logger.js)
logAction(action, userRole, description)

7. Error Handling:

->All async calls handle errors and alert users.

->Invalid credentials, unapproved access, or missing data alerts.

->Confirmations after successful operations.

8.  Security Considerations

->Firebase Authentication controls access.

->Firestore security rules restrict unauthorized reads/writes.

->Role-based UI and access control.

->Logs stored for auditing user actions.

9.  UI/UX Notes
->Simple, clean forms with validation.

->Consistent styling via style.css.

->Responsive design for mobile devices.

->Clear buttons for critical actions (approve, delete, book).

10.  Summary
    This LLD document covers the detailed design of all modules, their data interactions, and key functions for a maintainable, testable, and modular Student-Teacher Appointment booking system using Firebase backend and vanilla JS frontend.




    