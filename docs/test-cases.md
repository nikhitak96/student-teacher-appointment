# Test Cases for Student-Teacher Booking System

## 1. User Registration & Authentication

| Test Case ID | Description                      | Steps                                                     | Expected Result                     | Status (Pass/Fail) |
|--------------|--------------------------------|-----------------------------------------------------------|-----------------------------------|--------------------|
| TC-01        | Student Registration            | Fill registration form with valid data                    | User registered, pending approval |                    |
| TC-02        | Student Login (Unapproved)      | Login with unapproved student credentials                  | Login fails with "not approved"   |                    |
| TC-03        | Student Login (Approved)        | Login with approved student credentials                    | Login success, redirects to dashboard |                    |
| TC-04        | Admin Login                    | Login as admin with valid credentials                      | Admin dashboard loads             |                    |
| TC-05        | Teacher Login                 | Login as teacher with valid credentials                    | Teacher dashboard loads           |                    |

## 2. Admin Module

| Test Case ID | Description                      | Steps                                                     | Expected Result                     | Status (Pass/Fail) |
|--------------|--------------------------------|-----------------------------------------------------------|-----------------------------------|--------------------|
| TC-06        | Add Teacher                    | Admin adds teacher with valid details                      | Teacher added and listed           |                    |
| TC-07        | Approve Student                | Admin approves a pending student                           | Student approved, can login        |                    |
| TC-08        | Delete Teacher                | Admin deletes a teacher                                    | Teacher removed from list          |                    |
| TC-09        | Logout                        | Admin logs out                                            | Redirect to login page             |                    |

## 3. Teacher Module

| Test Case ID | Description                      | Steps                                                     | Expected Result                     | Status (Pass/Fail) |
|--------------|--------------------------------|-----------------------------------------------------------|-----------------------------------|--------------------|
| TC-10        | Schedule Appointment Slot      | Teacher creates a new appointment slot                    | Slot created and listed            |                    |
| TC-11        | View Appointments              | Teacher views upcoming appointments                       | List of appointments displayed     |                    |
| TC-12        | Complete Appointment           | Teacher marks appointment as completed                    | Status updated to completed        |                    |
| TC-13        | View Messages                 | Teacher views messages sent by students                   | Messages displayed                 |                    |
| TC-14        | Logout                        | Teacher logs out                                          | Redirect to login page             |                    |

## 4. Student Module

| Test Case ID | Description                      | Steps                                                     | Expected Result                     | Status (Pass/Fail) |
|--------------|--------------------------------|-----------------------------------------------------------|-----------------------------------|--------------------|
| TC-15        | Search Teachers               | Student searches teachers by department                   | Matching teachers displayed        |                    |
| TC-16        | Book Appointment              | Student books an available appointment slot               | Appointment status changes to booked |                    |
| TC-17        | View Appointments             | Student views their booked appointments                   | List displayed with correct details|                    |
| TC-18        | Send Message                 | Student sends message to teacher                           | Message saved and visible to teacher |                    |
| TC-19        | Logout                       | Student logs out                                          | Redirect to login page             |                    |

---


