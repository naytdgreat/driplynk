// src/redux/storage.js
const createNoopStorage = () => {
  return {
    getItem(_key) {
      return Promise.resolve(null);
    },
    setItem(_key, value) {
      return Promise.resolve(value);
    },
    removeItem(_key) {
      return Promise.resolve();
    },
  };
};

const createClientStorage = () => {
  if (typeof window === "undefined") {
    return createNoopStorage();
  }

  return {
    getItem(key) {
      return Promise.resolve(localStorage.getItem(key));
    },
    setItem(key, value) {
      return Promise.resolve(localStorage.setItem(key, value));
    },
    removeItem(key) {
      return Promise.resolve(localStorage.removeItem(key));
    },
  };
};

export const storage = createClientStorage();
