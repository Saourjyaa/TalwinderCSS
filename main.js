// utility list you gave, with x placeholders
const utility = [
  "p-x","m-x","bg-x","text-x","textFont-x",
  "text_left","text_center","text_right","text_justify",
  "border-x","borderColor-x","radius-x","flex",
  "items_center","justify_between","justify_center",
];

// helpers
const isNumeric = (v) => /^-?\d+(\.\d+)?$/.test(v);
const normalizeSize = (v) => (isNumeric(v) ? `${v}px` : v);
const normalizeColor = (v) => v;

// map dynamic handlers by prefix
const dynamicHandlers = {
  p: (v) => ({ padding: normalizeSize(v) }),
  m: (v) => ({ margin: normalizeSize(v) }),
  bg: (v) => ({ backgroundColor: normalizeColor(v) }),
  text: (v) => ({ color: normalizeColor(v) }),
  textFont: (v) => ({ fontSize: normalizeSize(v) }),
  border: (v) => ({
    borderWidth: normalizeSize(v),
    borderStyle: "solid",
    borderColor: "currentColor",
  }),
  borderColor: (v) => ({ borderColor: normalizeColor(v) }),
  radius: (v) => ({ borderRadius: normalizeSize(v) }),
};

// map static handlers
const staticHandlers = {
  text_left: () => ({ textAlign: "left" }),
  text_center: () => ({ textAlign: "center" }),
  text_right: () => ({ textAlign: "right" }),
  text_justify: () => ({ textAlign: "justify" }),
  flex: () => ({ display: "flex" }),
  items_center: () => ({ alignItems: "center" }),
  justify_between: () => ({ justifyContent: "space-between" }),
  justify_center: () => ({ justifyContent: "center" }),
};

function applyStyle(el, styles) {
  Object.entries(styles).forEach(([k, v]) => {
    el.style[k] = v;
  });
}

function applyUtilities() {
  document.querySelectorAll("[class]").forEach((el) => {
    el.classList.forEach((cls) => {
      // static full class names
      if (staticHandlers[cls]) {
        applyStyle(el, staticHandlers[cls]());
        return;
      }

      // dynamic <prefix>-<x> classes
      const parts = cls.split("-");
      if (parts.length === 2) {
        const [prefix, value] = parts;
        const handler = dynamicHandlers[prefix];
        if (handler) {
          applyStyle(el, handler(value));
        }
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", applyUtilities);