(function () {
  "use strict";

  var STORAGE_KEY = "daily-counter-value";

  var counterEl = document.getElementById("counter");
  var incrementBtn = document.getElementById("increment");
  var decrementBtn = document.getElementById("decrement");
  var resetBtn = document.getElementById("reset");
  var statusEl = document.getElementById("status");

  var count = loadCount();

  // Read the saved counter value. If it is missing or invalid, start at zero.
  function loadCount() {
    var savedValue = localStorage.getItem(STORAGE_KEY);
    var parsedValue = parseInt(savedValue, 10);

    if (isNaN(parsedValue)) {
      return 0;
    }

    return parsedValue;
  }

  // Save and display the current counter value.
  function render(message) {
    counterEl.textContent = String(count);
    localStorage.setItem(STORAGE_KEY, String(count));

    if (message) {
      statusEl.textContent = message;
    }
  }

  incrementBtn.addEventListener("click", function () {
    count += 1;
    render("Counter increased.");
  });

  decrementBtn.addEventListener("click", function () {
    count -= 1;
    render("Counter decreased.");
  });

  resetBtn.addEventListener("click", function () {
    count = 0;
    render("Counter reset.");
  });

  // Register the service worker only when the browser supports it.
  if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("service-worker.js")
        .then(function () {
          statusEl.textContent = "Ready to count offline.";
        })
        .catch(function () {
          statusEl.textContent = "Counter works, but offline setup failed.";
        });
    });
  }

  render("Ready to count.");
}());
