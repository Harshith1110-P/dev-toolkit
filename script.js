function copyCode(id) {
    function searchSnippets() {
  const input = document.getElementById("searchInput").value.toLowerCase();
  const snippets = document.getElementsByClassName("snippet");

  for (let i = 0; i < snippets.length; i++) {
    const text = snippets[i].innerText.toLowerCase();
    snippets[i].style.display = text.includes(input) ? "block" : "none";
  }
}

  const code = document.getElementById(id).innerText;
  navigator.clipboard.writeText(code);
  alert("Copied!");
}
function formatJSON() {
  const input = document.getElementById("jsonInput").value;
  const output = document.getElementById("jsonOutput");

  try {
    const parsed = JSON.parse(input);
    output.innerText = JSON.stringify(parsed, null, 2);
  } catch (err) {
    output.innerText = "Invalid JSON!";
  }
}
function encodeBase64() {
  const input = document.getElementById("base64Input").value;
  document.getElementById("base64Output").innerText = btoa(input);
}

function decodeBase64() {
  const input = document.getElementById("base64Input").value;
  try {
    document.getElementById("base64Output").innerText = atob(input);
  } catch {
    document.getElementById("base64Output").innerText = "Invalid Base64!";
  }
}
