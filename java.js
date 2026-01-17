const inputs = document.querySelectorAll('.form-control');
const bookmarkForm = document.querySelector('.bookmark');
const tableBody = document.querySelector('.siteData');
const deleteAllBtn = document.getElementById('deleteAll');

sites = JSON.parse(localStorage.getItem("sites"));

bookmarkForm.addEventListener("submit", function (e) {
  e.preventDefault();

  const site = {
    name: inputs[0].value,
    url: inputs[1].value,
    email: inputs[2].value,
    password: inputs[3].value
  };

  sites.push(site);
  localStorage.setItem("sites", JSON.stringify(sites));

  bookmarkForm.reset();
  displaySites();
});

function displaySites() {
  let result = "";

  sites.forEach((site, index) => {
    result += `
      <tr>
        <td>${site.name}</td>
        <td><a href="${site.url}" target="_blank">${site.url}</a></td>
        <td>${site.email}</td>
        <td>${site.password}</td>
        <td>
          <button class="btn btn-sm btn-danger" onclick="deleteSite(${index})">
            Delete
          </button>
        </td>
      </tr>
    `;
  });

  tableBody.innerHTML = result;
}

function deleteSite(index) {
  sites.splice(index, 1);
  localStorage.setItem("sites", JSON.stringify(sites));
  displaySites();
}

deleteAllBtn.addEventListener("click", function () {
  sites = [];
  localStorage.removeItem("sites");
  displaySites();
});

displaySites();
