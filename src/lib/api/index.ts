import { getQuranMazidAPI } from "./generated";
import { ensureApiClientInit } from "./init";

ensureApiClientInit();

export const api = getQuranMazidAPI();