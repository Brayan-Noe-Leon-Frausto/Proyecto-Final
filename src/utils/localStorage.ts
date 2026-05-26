// src/utils/localStorage.ts
export const getStorageData = <T>(key: string, defaultValue: T): T => {
  try {
    const item = window.localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.warn(`Error reading localStorage for key "${key}":`, error);
    return defaultValue;
  }
};

export const setStorageData = <T>(key: string, value: T): void => {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.warn(`Error setting localStorage for key "${key}":`, error);
  }
};