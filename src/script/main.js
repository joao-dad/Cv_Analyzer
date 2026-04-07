const analyzeBtn = document.getElementById("analyzeBtn");

analyzeBtn.addEventListener("click", (e) => {
  e.preventDefault(); 

  sendToBackend();

  window.location.href = "result.html";
});

async function sendToBackend() {

  const file = fileInput.files[0];
  const job = document.getElementById("jobDesc").value;

  if (!file) {
    alert("Selecione um CV");
    return;
  }

  if (!job) {
    alert("Insira a descrição da vaga");
    return;
  }

  console.log("Enviando ficheiro...");

  const formData = new FormData();
  formData.append("cv", file);
  formData.append("jobDescription", job);

  try {
    const res = await fetch("http://localhost:3000/analyze", {
      method: "POST",
      body: formData
    });

    const data = await res.json();

    console.log("Resposta:", data);

    localStorage.setItem("analysis", JSON.stringify(data));
    window.location.href = "result.html";

  } catch (error) {
    console.error("Erro:", error);
    alert("Erro ao enviar CV");
  }
}

function isValidFile(file) {
  const allowed = ["pdf", "docx"];
  const ext = file.name.split('.').pop().toLowerCase();
  return allowed.includes(ext);
}

const fileInfo = document.getElementById("fileInfo");

// FUNÇÃO PARA MOSTRAR INFO
function updateFileUI(file) {

  if (!isValidFile(file)) {
    alert("Apenas PDF ou DOCX");
    return;
  }

  dropText.textContent = file.name;

  const extension = file.name.split('.').pop().toUpperCase();
  const size = (file.size / 1024 / 1024).toFixed(2);

  fileInfo.textContent = `${extension} • ${size} MB`;
}

// DROP
dropZone.addEventListener("drop", (e) => {
  e.preventDefault();
  dropZone.classList.remove("dragover");

  const file = e.dataTransfer.files[0];
  fileInput.files = e.dataTransfer.files;

  updateFileUI(file);
});

// SELECT
fileInput.addEventListener("change", () => {
  const file = fileInput.files[0];
  if (!file) return;
  updateFileUI(file);
});

dropZone.addEventListener("dragover", (e) => {
  e.preventDefault();
  dropZone.classList.add("dragover");
});

dropZone.addEventListener("dragleave", () => {
  dropZone.classList.remove("dragover");
});

dropZone.addEventListener("click", () => {
  fileInput.click();
});

