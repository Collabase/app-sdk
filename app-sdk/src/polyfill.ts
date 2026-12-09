// The page runs in a worker without a DOM; both imports must run before React and the elements load.
import "@remote-dom/core/polyfill";
import "@remote-dom/react/polyfill";
