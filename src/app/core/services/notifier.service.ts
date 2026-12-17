import { inject , Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export type NotificationType = 'success' | 'edit' | 'delete';
@Injectable({
    providedIn: 'root'
})
export class NotifierService {
    private snackBar = inject(MatSnackBar); 

    showNotification(message: string, type: NotificationType): void {
        this.snackBar.open(message, 'Close', {
            duration: 3000,
            panelClass: [`notification-${type}`],
            verticalPosition: 'top',
        });
    }
}
        