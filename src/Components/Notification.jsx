import React from "react";

// This is "hasNotification" condition (Only one condition with "&&"):

function Notification() {
  const hasNotification = true;

  return (
    <>
      <div>{hasNotification && <p>You have new notification</p>}</div>
    </>
  );
}
export default Notification;
