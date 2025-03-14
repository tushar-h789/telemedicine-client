export interface UserListFiltersProps {
    showMonths: boolean;
    setShowMonths: (show: boolean) => void;
    selectedMonth: string;
    setSelectedMonth: (month: string) => void;
    listType: string;
    months: string[];
}