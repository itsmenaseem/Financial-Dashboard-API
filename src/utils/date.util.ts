import { isValid, parse } from "date-fns";
import { BadRequestError } from "../errors/bad-request.error";

export function parseDDMMYYYY(value: string): Date {
  const parsed = parse(value, "dd-MM-yyyy", new Date());

  if (!isValid(parsed)) {
    throw new BadRequestError("Date should be valid in DD-MM-YYYY format");
  }

  return parsed;
}
