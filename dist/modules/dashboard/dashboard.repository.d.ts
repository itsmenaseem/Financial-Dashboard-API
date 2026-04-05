export declare function getSummary(): Promise<{
    income: number;
    expense: number;
    balance: number;
}>;
export declare function getCategoryData(): Promise<any[]>;
export declare function getRecentRecords(): Promise<(import("../records/record.model").RecordDoc & Required<{
    _id: import("mongoose").Types.ObjectId;
}> & {
    __v: number;
})[]>;
export declare function getMonthlyTrend(): Promise<any[]>;
//# sourceMappingURL=dashboard.repository.d.ts.map