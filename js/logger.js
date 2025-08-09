// Universal logging function
function logAction(action, userRole, description) {
  db.collection("logs").add({
    timestamp: new Date().toISOString(),
    action,
    userRole,
    description
  });
}
