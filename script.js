const fileInput = document.getElementById("fileInput");
const fileList = document.getElementById("fileList");
const progressBar = document.getElementById("progress");
const storageRef = firebase.storage().ref();

function uploadFile() {
  const file = fileInput.files[0];
  if (!file) return alert("Please select a file first!");

  const uploadTask = storageRef.child("uploads/" + file.name).put(file);

  uploadTask.on(
    "state_changed",
    (snapshot) => {
      const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
      progressBar.style.width = progress + "%";
    },
    (error) => {
      alert("Upload failed: " + error.message);
    },
    () => {
      uploadTask.snapshot.ref.getDownloadURL().then((url) => {
        const li = document.createElement("li");
        li.innerHTML = `
          <a href="${url}" target="_blank">${file.name}</a>
          <button onclick="deleteFile('${file.name}', this)">Delete</button>`;
        fileList.appendChild(li);
        progressBar.style.width = "0%";
      });
    }
  );
}

function deleteFile(fileName, buttonElement) {
  const fileRef = storageRef.child("uploads/" + fileName);
  fileRef
    .delete()
    .then(() => {
      buttonElement.parentElement.remove();
      alert("File deleted successfully!");
    })
    .catch((error) => alert("Error deleting file: " + error.message));
}
