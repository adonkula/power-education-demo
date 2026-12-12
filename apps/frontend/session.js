import { createDemoSession } from "../backend-simulator/session.js";
import { state } from "./state.js";

export const session = createDemoSession(state);
