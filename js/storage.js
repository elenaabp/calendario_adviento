(function () {
  "use strict";
  var version = 1;
  try {
    version = Number((window.ADV_DATA && window.ADV_DATA.settings && window.ADV_DATA.settings.storageVersion) || 1);
  } catch (_) {
    version = 1;
  }
  var preview = new URLSearchParams(location.search).get("preview") === "1";
  var prefix = "adviento_dino_v" + version + "_" + (preview ? "preview_" : "");
  var memory = {};
  function read(key, fallback) {
    try {
      var value = localStorage.getItem(prefix + key);
      return value === null ? fallback : JSON.parse(value);
    } catch (_) {
      return Object.prototype.hasOwnProperty.call(memory, key)
        ? memory[key]
        : fallback;
    }
  }
  function write(key, value) {
    memory[key] = value;
    try {
      localStorage.setItem(prefix + key, JSON.stringify(value));
    } catch (_) {
      /* navegadores privados: memoria temporal */
    }
  }
  function addUnique(key, value) {
    var items = read(key, []);
    if (!items.includes(value)) {
      items.push(value);
      write(key, items);
    }
    return items;
  }
  window.ADVStore = { read: read, write: write, addUnique: addUnique };
})();
