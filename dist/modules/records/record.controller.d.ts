import { Request, Response } from "express";
export declare function createRecordController(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function searchRecordsController(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function deleteRecordController(req: Request, res: Response): Promise<void>;
export declare function updateRecordController(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getRecordController(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
export declare function getRecordsController(req: Request, res: Response): Promise<Response<any, Record<string, any>>>;
//# sourceMappingURL=record.controller.d.ts.map