import { Employee } from "../models/employee.model";
import { GROUPS,STATUSES } from "./master.data";

const FIRST_NAMES = [
    'Heri', 'Anto', 'Dimas','Joko','Abdul','Adi','Okto',
    'Veni','Dwi', 'Alya', 'Aisyah', 'Nabila', 'Zahra', 'Dinda', 'Nadia', 'Tiara', 'Putri', 'Ratih', 'Rani'
]

const LAST_NAMES = [
    'Saragi','Sidabalok','Sinaga', 'Sitohang','Sitorus', 'Sinurat',
    'Siallagan', 'Siregar','Nasution'
]

export function buildEmployees(total = 100 ) : Employee[]{
    return Array.from({length:total}, (_,i) => {
        const firstName = FIRST_NAMES[i % FIRST_NAMES.length];
        const lastName = LAST_NAMES[(i * 3 + 1 ) % LAST_NAMES.length];
        const username = `${firstName}.${lastName}${i+1}`.toLocaleLowerCase();
        const group = GROUPS[i % GROUPS.length];
        const status = STATUSES[i % STATUSES.length]

        return {
            username,
            firstName,
            lastName,
            email : `${username}@testmail.com`,
            birthDate : new Date(1980 + (i % 20), i % 12 , (i % 27) + 1).toISOString().split('T')[0],
            basicSalary: 5_000_000 + (i % 15) * 750_000,
            status,
            group,
            description : `Karyawan Divisi ${group}`
        };
    });
}