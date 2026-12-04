(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.StudyHubBackup = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";

  var OBJECT_KEYS = ["cs-lo", "cs-sec", "cs-sim", "cs-quiz", "cs-hq", "cs-notes"];
  var ARRAY_KEYS = ["cs-qh", "cs-bm", "cs-papers", "cs-ws"];

  function isRecord(value) {
    return value !== null && typeof value === "object" && !Array.isArray(value);
  }

  function validate(data, allowedKeys) {
    if (!isRecord(data) || !Array.isArray(allowedKeys)) return false;
    var allowed = new Set(allowedKeys);
    if (Object.keys(data).some(function (key) { return !allowed.has(key); })) return false;

    for (var i = 0; i < OBJECT_KEYS.length; i++) {
      var key = OBJECT_KEYS[i];
      if (!(key in data) || data[key] === null) continue;
      var value = data[key];
      if (!isRecord(value)) return false;
      if (["cs-lo", "cs-sec", "cs-sim"].indexOf(key) !== -1) {
        if (Object.values(value).some(function (entry) {
          return !Array.isArray(entry) || entry.some(function (item) { return typeof item !== "string"; });
        })) return false;
      }
      if (["cs-quiz", "cs-hq"].indexOf(key) !== -1 &&
          Object.values(value).some(function (entry) { return !isRecord(entry); })) return false;
      if (key === "cs-notes" && Object.values(value).some(function (entry) {
        return typeof entry !== "string" || entry.length > 20000;
      })) return false;
    }

    for (var j = 0; j < ARRAY_KEYS.length; j++) {
      var arrayKey = ARRAY_KEYS[j];
      if (!(arrayKey in data) || data[arrayKey] === null) continue;
      if (!Array.isArray(data[arrayKey]) || data[arrayKey].some(function (entry) {
        return !isRecord(entry);
      })) return false;
    }

    // Ensure every supplied value can be serialized before touching existing data.
    try {
      Object.keys(data).forEach(function (key) { JSON.stringify(data[key]); });
    } catch (error) {
      return false;
    }
    return true;
  }

  function replace(storage, allowedKeys, data) {
    if (!storage || !Array.isArray(allowedKeys) || !validate(data, allowedKeys)) {
      throw new Error("Invalid or incompatible backup data.");
    }

    var serialized = {};
    Object.keys(data).forEach(function (key) {
      serialized[key] = JSON.stringify(data[key]);
      if (typeof serialized[key] !== "string") throw new Error("Backup contains an unserializable value.");
    });

    var before = {};
    allowedKeys.forEach(function (key) { before[key] = storage.getItem(key); });

    try {
      allowedKeys.forEach(function (key) { storage.removeItem(key); });
      Object.keys(serialized).forEach(function (key) { storage.setItem(key, serialized[key]); });
      Object.keys(serialized).forEach(function (key) {
        if (storage.getItem(key) !== serialized[key]) {
          throw new Error("Storage verification failed for " + key + ".");
        }
      });
      allowedKeys.forEach(function (key) {
        if (!(key in serialized) && storage.getItem(key) !== null) {
          throw new Error("Storage verification failed while clearing " + key + ".");
        }
      });
      return true;
    } catch (error) {
      var rollbackError = null;
      try {
        allowedKeys.forEach(function (key) { storage.removeItem(key); });
        allowedKeys.forEach(function (key) {
          if (before[key] !== null) storage.setItem(key, before[key]);
        });
        allowedKeys.forEach(function (key) {
          if (storage.getItem(key) !== before[key]) throw new Error("Rollback verification failed for " + key + ".");
        });
      } catch (restoreError) {
        rollbackError = restoreError;
      }
      if (rollbackError) {
        var fatal = new Error("Backup import failed and automatic rollback could not be verified. Do not close this page; export or copy any remaining progress immediately.");
        fatal.cause = error;
        fatal.rollbackError = rollbackError;
        throw fatal;
      }
      throw new Error("Backup import failed. Your previous local progress has been restored. " + (error && error.message ? error.message : ""));
    }
  }

  return { validate: validate, replace: replace };
});
