/* Toggle between adding the "open" class to the toc when the user clicks the Table of Contents icon in the mobile
nav row to open and close the TOC pane that is hidden by default on mobile devices */
function dynamicTOC() {
  var x = document.getElementById("i-toc-outer-container");
  if (x.className === "toc") {
    x.className += " opened";
  } else {
    x.className = "toc";
  }
}
