import { disconnectDatabase } from "./utils/database.mjs";
import * as api from "./utils/api.js";

disconnectDatabase();
api.getDataFromApi();
