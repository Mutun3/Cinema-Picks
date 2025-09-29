document.addEventListener("DOMContentLoaded", function () {
  const filmList = document.querySelector(".films-list");
  const filmForm = document.getElementById("new-film-form");
  const filmInput = document.getElementById("film-input");
  const submitBtn = document.getElementById("form-submit");
  const cancelBtn = document.getElementById("form-cancel");

  let filmBeingEdited = null;

  // Handle clicks on list (edit/delete)
  filmList.addEventListener("click", function (e) {
    if (e.target.closest(".btn-remove")) {
      e.target.closest("li").remove();
    }

    if (e.target.closest(".btn-update")) {
      const li = e.target.closest("li");
      const currentTitle = li.querySelector(".film-title").textContent;

      filmInput.value = currentTitle;
      filmInput.focus();

      filmBeingEdited = li;
      submitBtn.textContent = "Update";
      cancelBtn.style.display = "inline-block";
    }
  });

  // Add or update film
  filmForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const value = filmInput.value.trim();
    if (!value) {
      alert("Please enter a movie title!");
      return;
    }

    if (filmBeingEdited) {
      // update existing
      filmBeingEdited.querySelector(".film-title").textContent = value;
      resetForm();
    } else {
      // create new
      const li = document.createElement("li");

      const titleSpan = document.createElement("span");
      titleSpan.className = "film-title";
      titleSpan.textContent = value;

      const editBtn = document.createElement("button");
      editBtn.className = "btn-update";
      editBtn.innerHTML = '<i class="fa-solid fa-pen-fancy"></i> Edit';

      const removeBtn = document.createElement("button");
      removeBtn.className = "btn-remove";
      removeBtn.textContent = "Remove";

      li.append(titleSpan, editBtn, removeBtn);
      filmList.appendChild(li);

      resetForm();
    }
  });

  // Cancel editing
  cancelBtn.addEventListener("click", resetForm);

  function resetForm() {
    filmBeingEdited = null;
    filmForm.reset();
    submitBtn.textContent = "Add";
    cancelBtn.style.display = "none";
  }
});
