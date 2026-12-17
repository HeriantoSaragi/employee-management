import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { SortDirection } from '@angular/material/sort';

export interface ListState {
    name : string;
    email : string;
    pageIndex : number;
    pageSize : number;
    sortActive : string;
    sortDirection : SortDirection;
}

@Injectable({
    providedIn: 'root'
})
export class ListStateService {
    state : ListState = {
        name : '',
        email : '',
        pageIndex : 0,
        pageSize : 10,
        sortActive : '',
        sortDirection : 'asc'
    };  
}