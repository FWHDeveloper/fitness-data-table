export interface IColumnDef<T> {
    headerText: string;
    field: keyof T;
    columnType?: string;
    sortable?: boolean;
    sortDirection?: 'asc' | 'desc' | '';
    render?: (row: T) => string | undefined;
}

export interface IUser {
    id: number;
    name: string;
    activity: string;
    weight: number;
    duration: number;
    caloriesBurned: number;
    status: "Active" | "Injured" | "Rest";
    date: string;
}