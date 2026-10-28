
export const getErrorMessage = (
    error,
    fallback = "Something went wrong. Please try again."
) => {
    if (error?.response) {
        const data = error.response.data;

        const first =
            Array.isArray(data?.errors) && data.errors[0];

        const firstMsg =
            first &&
            (first.message ||
                (typeof first === "string" ? first : ""));

        if (typeof data?.message === "string" && data.message) {
            return firstMsg
                ? `${data.message}: ${firstMsg}`
                : data.message;
        }

        if (firstMsg) return firstMsg;

        return `${fallback} (${error.response.status})`;
    }

    if (error?.request) {
        return "Cannot reach the server. Is the backend running?";
    }

    return error?.message || fallback;
};


// Format a date for display
export const formatDate = (value) => {
    if (!value) return "";

    const d = new Date(value);

    if (Number.isNaN(d.getTime())) return "";

    return d.toLocaleDateString(undefined, {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};


// Convert a stored file path into a browser-accessible URL
const FILE_BASE = (
    import.meta.env.VITE_FILE_URL ||
    (import.meta.env.VITE_API_URL
        ? import.meta.env.VITE_API_URL.replace(/\/api\/?$/, "")
        : "http://localhost:3000")
).replace(/\/+$/, "");

export const fileUrl = (path) => {
    if (!path) return null;

    // Don't modify an already complete URL
    if (/^https?:\/\//i.test(path)) {
        return path;
    }

    // Remove leading slash to avoid URL issues
    const cleanPath = String(path).replace(/^\/+/, "");

    return `${FILE_BASE}/${cleanPath}`;
};


// Convert different API response shapes into an array
export const toList = (data, ...keys) => {
    if (Array.isArray(data)) return data;

    for (const key of keys) {
        if (Array.isArray(data?.[key])) {
            return data[key];
        }
    }

    return [];
};


// Convert different pin values into a boolean
const isTrue = (value) =>
    value === true ||
    value === 1 ||
    value === "1" ||
    value === "true";


// Normalize thought data from the backend
export const normalizeThought = (thought) => ({
    ...thought,

    pinned: isTrue(
        thought.is_pinned ??
        thought.pinned ??
        thought.isPinned
    ),

    createdAt:
        thought.created_at ??
        thought.createdAt ??
        thought.note_date ??
        null,
});


// Normalize task data from the backend
export const normalizeTask = (task) => ({
    ...task,

    dueDate:
        task.due_date ??
        task.dueDate ??
        null,
});


// Create a consistent date key
const dayKey = (date) =>
    `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;


// Calculate consecutive days with at least one thought
export const calcStreak = (thoughts) => {
    const days = new Set();

    thoughts.forEach((thought) => {
        if (!thought.createdAt) return;

        const date = new Date(thought.createdAt);

        if (!Number.isNaN(date.getTime())) {
            days.add(dayKey(date));
        }
    });

    if (days.size === 0) return 0;

    const cursor = new Date();

    if (!days.has(dayKey(cursor))) {
        cursor.setDate(cursor.getDate() - 1);
    }

    let streak = 0;

    while (days.has(dayKey(cursor))) {
        streak += 1;
        cursor.setDate(cursor.getDate() - 1);
    }

    return streak;
};


// Check whether a task is overdue
export const isOverdue = (dueDate, status) => {
    if (!dueDate || status === "done" || status === "completed") {
        return false;
    }

    const due = new Date(dueDate);

    if (Number.isNaN(due.getTime())) return false;

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    due.setHours(0, 0, 0, 0);

    return due < today;
};


// Convert a date into YYYY-MM-DD for date inputs
export const toDateInputValue = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
        return String(value).slice(0, 10);
    }

    const pad = (number) =>
        String(number).padStart(2, "0");

    return `${date.getFullYear()}-${pad(
        date.getMonth() + 1
    )}-${pad(date.getDate())}`;
};


// Respect the user's reduced-motion preference
export const prefersReducedMotion = () =>
    typeof window !== "undefined" &&
    Boolean(
        window.matchMedia?.(
            "(prefers-reduced-motion: reduce)"
        ).matches
    );