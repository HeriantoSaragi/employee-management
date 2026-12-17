import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
    name: 'rupiah'
})
export class RupiahPipe implements PipeTransform {
    private readonly formatter = new Intl.NumberFormat('id-ID', {
        // style: 'currency',
        // currency: 'IDR',
        minimumFractionDigits: 2,
        maximumFractionDigits: 2
    });

    transform(value: number): string {
        return  `Rp. ${this.formatter.format(value).slice(3)}`;
    }
}