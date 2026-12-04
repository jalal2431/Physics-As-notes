(function (root, factory) {
  "use strict";
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) root.StudyHubBackup = api;
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  "use strict";
  var OBJECT_KEYS = ["cs-lo", "cs-sec", "cs-sim", "cs-quiz", "cs-hq", "cs-notes"];
  var ARRAY_KEYS = ["cs-qh", "cs-bm", "cs-papers", "cs-ws"];
  var MAX_BACKUP_CHARS = 1500000;
  var MAX_DEPTH = 10;
  var MAX_NODES = 20000;
  var MAX_COLLECTION_ITEMS = 5000;
  var MAX_STRING_CHARS = 20000;

  function isRecord(value) { return value !== null && typeof value === "object" && !Array.isArray(value); }
  function isSafeJson(value, depth, budget) {
    if (++budget.nodes > MAX_NODES || depth > MAX_DEPTH) return false;
    if (value === null || typeof value === "boolean") return true;
    if (typeof value === "string") return value.length <= MAX_STRING_CHARS;
    if (typeof value === "number") return Number.isFinite(value);
    if (Array.isArray(value)) {
      if (value.length > MAX_COLLECTION_ITEMS) return false;
      return value.every(function (item) { return isSafeJson(item, depth + 1, budget); });
    }
    if (isRecord(value)) {
      var keys = Object.keys(value);
      if (keys.length > MAX_COLLECTION_ITEMS) return false;
      return keys.every(function (key) {
        return key.length <= 256 && key !== "__proto__" && key !== "prototype" &&
          key !== "constructor" && isSafeJson(value[key], depth + 1, budget);
      });
    }
    return false;
  }
  function validOptionalNumber(record, field) {
    return !(field in record) || (Number.isInteger(record[field]) && record[field] >= 0);
  }
  function validOptionalString(record, field) {
    return !(field in record) || (typeof record[field] === "string" && record[field].length <= MAX_STRING_CHARS);
  }
  function validOptionalStringArray(record, field) {
    return !(field in record) || (Array.isArray(record[field]) && record[field].length <= MAX_COLLECTION_ITEMS &&
      record[field].every(function (item) { return typeof item === "string" && item.length <= 256; }));
  }
  function validQuizRecord(record, history) {
    if (!isRecord(record)) return false;
    if (!validOptionalNumber(record, "score") || !validOptionalNumber(record, "total") ||
        !validOptionalNumber(record, "answered") || !validOptionalNumber(record, "correct") ||
        !validOptionalNumber(record, "attempts") || !validOptionalNumber(record, "best") ||
        !validOptionalNumber(record, "at")) return false;
    if (!validOptionalString(record, "id") || !validOptionalString(record, "ch") ||
        !validOptionalString(record, "last") || !validOptionalStringArray(record, "wrong")) return false;
    if (history && ("score" in record || "total" in record) &&
        (!("score" in record) || !("total" in record))) return false;
    return true;
  }
  function validate(data, allowedKeys) {
    if (!isRecord(data) || !Array.isArray(allowedKeys)) return false;
    var allowed = new Set(allowedKeys);
    if (Object.keys(data).some(function (key) { return !allowed.has(key); })) return false;
    var budget = { nodes: 0 };
    if (!isSafeJson(data, 0, budget)) return false;
    for (var i = 0; i < OBJECT_KEYS.length; i++) {
      var key = OBJECT_KEYS[i];
      if (!(key in data) || data[key] === null) continue;
      var value = data[key];
      if (!isRecord(value)) return false;
      if (["cs-lo", "cs-sec", "cs-sim"].indexOf(key) !== -1 && Object.values(value).some(function (entry) {
        return !Array.isArray(entry) || entry.some(function (item) { return typeof item !== "string"; });
      })) return false;
      if (["cs-quiz", "cs-hq"].indexOf(key) !== -1 && Object.values(value).some(function (entry) {
        if (!isRecord(entry)) return true;
        if (!validQuizRecord(entry, false)) return true;
        if (key === "cs-hq" && "wrong" in entry && !validOptionalStringArray(entry, "wrong")) return true;
        return false;
      })) return false;
      if (key === "cs-notes" && Object.values(value).some(function (entry) { return typeof entry !== "string" || entry.length > MAX_STRING_CHARS; })) return false;
    }
    for (var j = 0; j < ARRAY_KEYS.length; j++) {
      var arrayKey = ARRAY_KEYS[j];
      if (!(arrayKey in data) || data[arrayKey] === null) continue;
      if (!Array.isArray(data[arrayKey]) || data[arrayKey].some(function (entry) {
        if (!isRecord(entry)) return true;
        if (arrayKey === "cs-qh") return !validQuizRecord(entry, true);
        if (arrayKey === "cs-bm") return !validOptionalString(entry, "id") || !validOptionalString(entry, "label") || !validOptionalNumber(entry, "at");
        return false;
      })) return false;
    }
    try {
      var serialized = JSON.stringify(data);
      if (typeof serialized !== "string" || serialized.length > MAX_BACKUP_CHARS) return false;
    } catch (error) { return false; }
    return true;
  }
  function replace(storage, allowedKeys, data) {
    if (!storage || !Array.isArray(allowedKeys) || !validate(data, allowedKeys)) throw new Error("Invalid or incompatible backup data.");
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
        if (storage.getItem(key) !== serialized[key]) throw new Error("Storage verification failed for " + key + ".");
      });
      allowedKeys.forEach(function (key) {
        if (!(key in serialized) && storage.getItem(key) !== null) throw new Error("Storage verification failed while clearing " + key + ".");
      });
      return true;
    } catch (error) {
      var rollbackError = null;
      try {
        allowedKeys.forEach(function (key) { storage.removeItem(key); });
        allowedKeys.forEach(function (key) { if (before[key] !== null) storage.setItem(key, before[key]); });
        allowedKeys.forEach(function (key) {
          if (storage.getItem(key) !== before[key]) throw new Error("Rollback verification failed for " + key + ".");
        });
      } catch (restoreError) { rollbackError = restoreError; }
      if (rollbackError) {
        var fatal = new Error("Backup import failed and automatic rollback could not be verified. Do not close this page; export or copy any remaining progress immediately.");
        fatal.cause = error; fatal.rollbackError = rollbackError; throw fatal;
      }
      throw new Error("Backup import failed. Your previous local progress has been restored. " + (error && error.message ? error.message : ""));
    }
  }
  return { validate: validate, replace: replace };
});
