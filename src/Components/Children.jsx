import React from "react";

// Children Prop receives its all children from parent (App.jsx):

function Children({ children }) {
  // console.log("Children: ", children);

  return <div className="card">{children}</div>;
}
export default Children;
