import { format } from 'date-fns';
import * as XLSX from 'xlsx';

export const downloadExcel = (data) => {
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Report');
    XLSX.writeFile(workbook, 'report.xlsx');
};


export function formatDate(dateString) {
    return format(new Date(dateString), 'MM/dd/yyyy');
}

export function concateName(f_name, l_name) {
    return f_name + " " + l_name
}

export function formatDateTime(dateString) {
    const date = new Date(dateString);
    return format(date, "MMM d, h:mm a");
}