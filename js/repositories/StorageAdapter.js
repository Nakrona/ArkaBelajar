(function (ns) {
  'use strict';

  class StorageAdapter {
    getItem(_key) {
      throw new Error('StorageAdapter#getItem must be implemented');
    }

    setItem(_key, _value) {
      throw new Error('StorageAdapter#setItem must be implemented');
    }
  }

  class LocalStorageAdapter extends StorageAdapter {
    constructor(storage = window.localStorage) {
      super();
      this.storage = storage;
    }

    getItem(key) {
      try {
        return this.storage.getItem(key);
      } catch (_err) {
        return null;
      }
    }

    setItem(key, value) {
      try {
        this.storage.setItem(key, String(value));
      } catch (_err) {
        // Ignore quota/sandbox restrictions on file:// environments
      }
    }
  }

  class MemoryStorageAdapter extends StorageAdapter {
    constructor() {
      super();
      this.store = new Map();
    }

    getItem(key) {
      return this.store.has(key) ? this.store.get(key) : null;
    }

    setItem(key, value) {
      this.store.set(key, String(value));
    }
  }

  ns.repositories.StorageAdapter = StorageAdapter;
  ns.repositories.LocalStorageAdapter = LocalStorageAdapter;
  ns.repositories.MemoryStorageAdapter = MemoryStorageAdapter;
})(window.PancasilaQuiz);
