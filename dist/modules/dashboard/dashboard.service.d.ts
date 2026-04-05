export declare function getSummaryService(): Promise<{
    income: number;
    expense: number;
    balance: number;
}>;
export declare function getCategoryService(): Promise<any[]>;
export declare function getRecentService(): Promise<(import("../records/record.model").RecordDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare function getTrendService(): Promise<any[]>;
//# sourceMappingURL=dashboard.service.d.ts.map