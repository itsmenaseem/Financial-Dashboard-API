"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.parseDDMMYYYY = parseDDMMYYYY;
const date_fns_1 = require("date-fns");
const parse_1 = require("date-fns/parse");
const bad_request_error_1 = require("../errors/bad-request.error");
function parseDDMMYYYY(value) {
    const parsed = (0, parse_1.parse)(value, "dd-MM-yyyy", new Date());
    if (!(0, date_fns_1.isValid)(parsed)) {
        throw new bad_request_error_1.BadRequestError("Date should be valid in DD-MM-YYYY format");
    }
    return parsed;
}
//# sourceMappingURL=date.util.js.map