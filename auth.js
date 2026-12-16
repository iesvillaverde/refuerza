(function () {
  var ACCESS_OPEN = false;
  var KEY = "refuerza-auth";

  if (!ACCESS_OPEN) {
    try {
      sessionStorage.removeItem(KEY);
    } catch (err) {}
    location.replace("login.html?closed=1");
    return;
  }

  var authed = false;
  try {
    authed = sessionStorage.getItem(KEY) === "ok";
  } catch (err) {
    authed = false;
  }

  if (!authed) {
    var next = location.pathname.split("/").pop() + location.search + location.hash;
    if (!/^[a-z0-9-]+\.html(?:[?#].*)?$/i.test(next)) {
      next = "index.html";
    }
    location.replace("login.html?next=" + encodeURIComponent(next));
    return;
  }

  document.addEventListener("DOMContentLoaded", function () {
    var nav = document.querySelector(".site-nav");
    if (!nav) return;
    var link = document.createElement("a");
    link.href = "#";
    link.textContent = "Salir";
    link.addEventListener("click", function (event) {
      event.preventDefault();
      try {
        sessionStorage.removeItem(KEY);
      } catch (err) {}
      location.replace("login.html");
    });
    nav.appendChild(link);
  });
})();
