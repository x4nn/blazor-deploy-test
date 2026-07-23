export function load(key) {
    try {
        const item = localStorage.getItem(key);
        return item ? item : null;
    } catch {
        return null;
    }
}

export function save(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
    } catch {
        // Ignore storage errors in this demo app.
    }
}
